ALTER TABLE public.visitor_sessions_detailed
  ADD COLUMN IF NOT EXISTS interaction_activity jsonb NOT NULL DEFAULT '{}'::jsonb;

CREATE OR REPLACE FUNCTION public.record_visitor_session(
  _session_id uuid,
  _country_code text,
  _country_name text,
  _page_path text,
  _duration_seconds integer,
  _detailed boolean,
  _is_new_session boolean,
  _interaction jsonb DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  normalized_code text := upper(trim(_country_code));
  normalized_name text := trim(_country_name);
  safe_duration integer := greatest(0, least(_duration_seconds, 1800));
  should_record_detail boolean := coalesce(_detailed, false) AND normalized_code IN ('SG', 'HK');
  interaction_kind text;
  interaction_label text;
  interaction_target text;
  interaction_key text;
  prior_count integer;
BEGIN
  IF _session_id IS NULL
     OR normalized_code !~ '^[A-Z]{2}$'
     OR normalized_name IS NULL
     OR char_length(normalized_name) < 1
     OR char_length(normalized_name) > 80
     OR _page_path !~ '^/(|academics|projects|projects/agrisoter|projects/aerovictors|achievements|contact|privacy-policy)$'
     OR _duration_seconds IS NULL
     OR _duration_seconds < 0
     OR _duration_seconds > 1800 THEN
    RAISE EXCEPTION 'Invalid visitor event';
  END IF;

  IF coalesce(_is_new_session, false) THEN
    INSERT INTO public.visitor_country_daily (country_code, country_name, visit_date, visit_count)
    VALUES (normalized_code, normalized_name, current_date, 1)
    ON CONFLICT (country_code, visit_date) DO UPDATE SET
      country_name = EXCLUDED.country_name,
      visit_count = public.visitor_country_daily.visit_count + 1;
  END IF;

  IF should_record_detail THEN
    IF _interaction IS NOT NULL THEN
      interaction_kind := _interaction->>'kind';
      interaction_label := left(replace(coalesce(_interaction->>'label', ''), E'\n', ' '), 80);
      interaction_target := left(coalesce(_interaction->>'target', 'unknown'), 120);
      IF interaction_kind NOT IN ('link', 'button', 'submit') THEN
        RAISE EXCEPTION 'Invalid interaction';
      END IF;
      interaction_key := interaction_kind || ':' || interaction_label || ':' || interaction_target;
    END IF;

    INSERT INTO public.visitor_sessions_detailed (
      session_id, country_code, country_name, duration_seconds, page_activity, interaction_activity
    ) VALUES (
      _session_id,
      normalized_code,
      normalized_name,
      safe_duration,
      jsonb_build_object(_page_path, jsonb_build_object('duration_seconds', safe_duration)),
      CASE WHEN interaction_key IS NULL THEN '{}'::jsonb
           ELSE jsonb_build_object(
             _page_path,
             jsonb_build_object(
               interaction_key,
               jsonb_build_object('kind', interaction_kind, 'label', interaction_label, 'target', interaction_target, 'count', 1)
             )
           ) END
    )
    ON CONFLICT (session_id) DO UPDATE SET
      country_name = EXCLUDED.country_name,
      last_seen_at = now(),
      duration_seconds = least(1800, public.visitor_sessions_detailed.duration_seconds + safe_duration),
      page_activity = jsonb_set(
        public.visitor_sessions_detailed.page_activity,
        ARRAY[_page_path],
        jsonb_build_object(
          'duration_seconds',
          least(1800, coalesce((public.visitor_sessions_detailed.page_activity -> _page_path ->> 'duration_seconds')::integer, 0) + safe_duration)
        ),
        true
      ),
      interaction_activity = CASE
        WHEN interaction_key IS NULL THEN public.visitor_sessions_detailed.interaction_activity
        ELSE
          CASE WHEN (public.visitor_sessions_detailed.interaction_activity -> _page_path -> interaction_key) IS NULL
            THEN jsonb_set(
              public.visitor_sessions_detailed.interaction_activity,
              ARRAY[_page_path, interaction_key],
              jsonb_build_object('kind', interaction_kind, 'label', interaction_label, 'target', interaction_target, 'count', 1),
              true
            )
            ELSE jsonb_set(
              public.visitor_sessions_detailed.interaction_activity,
              ARRAY[_page_path, interaction_key, 'count'],
              to_jsonb(coalesce((public.visitor_sessions_detailed.interaction_activity -> _page_path -> interaction_key ->> 'count')::integer, 0) + 1),
              true
            )
          END
      END;
  END IF;

  PERFORM public.prune_visitor_analytics();
END;
$function$;

REVOKE ALL ON FUNCTION public.record_visitor_session(uuid, text, text, text, integer, boolean, boolean, jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_visitor_session(uuid, text, text, text, integer, boolean, boolean, jsonb) TO service_role;
