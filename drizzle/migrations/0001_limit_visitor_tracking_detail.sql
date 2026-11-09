CREATE TABLE public.visitor_country_daily (
  country_code text NOT NULL,
  country_name text NOT NULL,
  visit_date date NOT NULL DEFAULT current_date,
  visit_count integer NOT NULL DEFAULT 0,
  PRIMARY KEY (country_code, visit_date)
);
GRANT ALL ON public.visitor_country_daily TO service_role;
ALTER TABLE public.visitor_country_daily ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.visitor_sessions_detailed (
  session_id uuid PRIMARY KEY,
  country_code text NOT NULL CHECK (country_code IN ('SG', 'HK')),
  country_name text NOT NULL,
  first_seen_at timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  duration_seconds integer NOT NULL DEFAULT 0,
  page_activity jsonb NOT NULL DEFAULT '{}'::jsonb
);
GRANT ALL ON public.visitor_sessions_detailed TO service_role;
ALTER TABLE public.visitor_sessions_detailed ENABLE ROW LEVEL SECURITY;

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
SET search_path = public
AS $$
DECLARE
  normalized_country text := upper(_country_code);
  should_record_detail boolean := _detailed AND upper(_country_code) IN ('SG', 'HK');
  safe_duration integer := greatest(0, least(_duration_seconds, 1800));
BEGIN
  IF normalized_country !~ '^[A-Z]{2}$'
     OR char_length(_country_name) < 1
     OR char_length(_country_name) > 80
     OR _page_path !~ '^/(|academics|projects|achievements|contact)(#[a-z0-9-]+)?$'
     OR _duration_seconds < 0
     OR _duration_seconds > 1800 THEN
    RAISE EXCEPTION 'Invalid visitor event';
  END IF;

  IF _is_new_session THEN
    INSERT INTO public.visitor_country_daily (country_code, country_name, visit_date, visit_count)
    VALUES (normalized_country, _country_name, current_date, 1)
    ON CONFLICT (country_code, visit_date) DO UPDATE SET
      country_name = EXCLUDED.country_name,
      visit_count = public.visitor_country_daily.visit_count + 1;
  END IF;

  IF should_record_detail THEN
    INSERT INTO public.visitor_sessions_detailed (
      session_id, country_code, country_name, duration_seconds, page_activity
    ) VALUES (
      _session_id,
      normalized_country,
      _country_name,
      safe_duration,
      CASE WHEN _page_path <> '/' AND safe_duration > 0
        THEN jsonb_build_object(_page_path, jsonb_build_object('duration_seconds', safe_duration))
        ELSE '{}'::jsonb
      END
    )
    ON CONFLICT (session_id) DO UPDATE SET
      country_name = EXCLUDED.country_name,
      last_seen_at = now(),
      duration_seconds = public.visitor_sessions_detailed.duration_seconds + safe_duration,
      page_activity = CASE
        WHEN _page_path <> '/' AND safe_duration > 0 THEN jsonb_set(
          public.visitor_sessions_detailed.page_activity,
          ARRAY[_page_path],
          jsonb_build_object(
            'duration_seconds',
            coalesce((public.visitor_sessions_detailed.page_activity -> _page_path ->> 'duration_seconds')::integer, 0) + safe_duration
          ),
          true
        )
        ELSE public.visitor_sessions_detailed.page_activity
      END;
  END IF;

  DELETE FROM public.visitor_country_daily WHERE visit_date < current_date - 30;
  DELETE FROM public.visitor_sessions_detailed WHERE first_seen_at < now() - interval '30 days';
END;
$$;
REVOKE ALL ON FUNCTION public.record_visitor_session(uuid, text, text, text, integer, boolean) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.record_visitor_session(uuid, text, text, text, integer, boolean, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_visitor_session(uuid, text, text, text, integer, boolean, boolean) TO service_role;
COMMENT ON TABLE public.visitor_sessions IS 'DEPRECATED: replaced by visitor_country_daily and visitor_sessions_detailed to avoid storing per-visit data outside Singapore and Hong Kong.';