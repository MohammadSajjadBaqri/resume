CREATE EXTENSION IF NOT EXISTS pg_cron WITH SCHEMA pg_catalog;

CREATE OR REPLACE FUNCTION public.prune_visitor_analytics()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
  DELETE FROM public.visitor_country_daily WHERE visit_date < current_date - 365;
  DELETE FROM public.visitor_sessions_detailed WHERE first_seen_at < now() - interval '365 days';
END;
$function$;

REVOKE ALL ON FUNCTION public.prune_visitor_analytics() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.prune_visitor_analytics() TO service_role;

CREATE OR REPLACE FUNCTION public.record_visitor_session(
  _session_id uuid,
  _country_code text,
  _country_name text,
  _page_path text,
  _duration_seconds integer,
  _detailed boolean,
  _is_new_session boolean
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
  should_record_detail boolean := coalesce(_detailed, false) AND upper(trim(_country_code)) IN ('SG', 'HK');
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
    INSERT INTO public.visitor_sessions_detailed (
      session_id, country_code, country_name, duration_seconds, page_activity
    ) VALUES (
      _session_id,
      normalized_code,
      normalized_name,
      safe_duration,
      jsonb_build_object(_page_path, jsonb_build_object('duration_seconds', safe_duration))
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
      );
  END IF;

  PERFORM public.prune_visitor_analytics();
END;
$function$;

SELECT cron.schedule(
  'visitor-analytics-retention',
  '0 3 * * *',
  'SELECT public.prune_visitor_analytics();'
);