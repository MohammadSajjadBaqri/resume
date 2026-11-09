CREATE TABLE public.visitor_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL UNIQUE,
  country_code text NOT NULL,
  country_name text NOT NULL,
  first_seen_at timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  duration_seconds integer NOT NULL DEFAULT 0,
  page_activity jsonb NOT NULL DEFAULT '{}'::jsonb,
  detailed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.visitor_sessions TO service_role;
ALTER TABLE public.visitor_sessions ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.record_visitor_session(
  _session_id uuid,
  _country_code text,
  _country_name text,
  _page_path text,
  _duration_seconds integer,
  _detailed boolean
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  should_record_detail boolean := _detailed AND upper(_country_code) IN ('SG', 'HK');
  safe_duration integer := greatest(0, least(_duration_seconds, 3600));
BEGIN
  INSERT INTO public.visitor_sessions (
    session_id, country_code, country_name, duration_seconds, page_activity, detailed
  ) VALUES (
    _session_id,
    upper(_country_code),
    _country_name,
    CASE WHEN should_record_detail THEN safe_duration ELSE 0 END,
    CASE
      WHEN should_record_detail AND _page_path <> '' THEN
        jsonb_build_object(_page_path, jsonb_build_object('duration_seconds', safe_duration))
      ELSE '{}'::jsonb
    END,
    should_record_detail
  )
  ON CONFLICT (session_id) DO UPDATE SET
    country_code = upper(EXCLUDED.country_code),
    country_name = EXCLUDED.country_name,
    last_seen_at = now(),
    duration_seconds = CASE
      WHEN should_record_detail THEN public.visitor_sessions.duration_seconds + safe_duration
      ELSE 0
    END,
    page_activity = CASE
      WHEN should_record_detail AND _page_path <> '' THEN
        jsonb_set(
          CASE
            WHEN jsonb_typeof(public.visitor_sessions.page_activity) = 'object'
              THEN public.visitor_sessions.page_activity
            ELSE '{}'::jsonb
          END,
          ARRAY[_page_path],
          jsonb_build_object(
            'duration_seconds',
            coalesce((public.visitor_sessions.page_activity -> _page_path ->> 'duration_seconds')::integer, 0) + safe_duration
          ),
          true
        )
      WHEN should_record_detail THEN public.visitor_sessions.page_activity
      ELSE '{}'::jsonb
    END,
    detailed = should_record_detail;
END;
$$;
REVOKE ALL ON FUNCTION public.record_visitor_session(uuid, text, text, text, integer, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_visitor_session(uuid, text, text, text, integer, boolean) TO service_role;