import { useCallback, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

const COUNTRY_KEY = "visitor-analytics-country-v1";
const SESSION_KEY = "visitor-analytics-session-v1";
const TRACKED_KEY = "visitor-analytics-session-sent-v1";
const ALLOWED_PATHS = new Set(["/", "/academics", "/projects", "/achievements", "/contact"]);

interface CountryInfo {
  code: string;
  name: string;
}

function getSessionId(): string {
  const stored = window.sessionStorage.getItem(SESSION_KEY);
  if (stored) return stored;
  const id = crypto.randomUUID();
  window.sessionStorage.setItem(SESSION_KEY, id);
  return id;
}

async function detectCountry(): Promise<CountryInfo | null> {
  try {
    const cached = window.sessionStorage.getItem(COUNTRY_KEY);
    if (cached) {
      const parsed: unknown = JSON.parse(cached);
      if (
        typeof parsed === "object" && parsed !== null &&
        "code" in parsed && typeof parsed.code === "string" &&
        "name" in parsed && typeof parsed.name === "string"
      ) return { code: parsed.code, name: parsed.name };
    }

    const response = await fetch("https://ipapi.co/json/", { headers: { Accept: "application/json" } });
    if (!response.ok) return null;
    const payload: unknown = await response.json();
    if (typeof payload !== "object" || payload === null || !("country_code" in payload) || !("country_name" in payload)) return null;
    const code = payload.country_code;
    const name = payload.country_name;
    if (typeof code !== "string" || !/^[A-Za-z]{2}$/.test(code) || typeof name !== "string" || !name.trim()) return null;
    const result = { code: code.toUpperCase(), name: name.trim().slice(0, 80) };
    window.sessionStorage.setItem(COUNTRY_KEY, JSON.stringify(result));
    return result;
  } catch {
    return null;
  }
}

export const VisitorTracker = () => {
  const { pathname } = useLocation();

  const record = useCallback(async (path: string, seconds: number) => {
    if (!ALLOWED_PATHS.has(path)) return;
    const country = await detectCountry();
    if (!country) return;

    const sessionId = getSessionId();
    const wasTracked = window.sessionStorage.getItem(TRACKED_KEY) === "yes";
    if (!wasTracked) window.sessionStorage.setItem(TRACKED_KEY, "yes");

    const { error } = await supabase.functions.invoke("visitor-analytics", {
      body: {
        action: "record",
        sessionId,
        countryCode: country.code,
        countryName: country.name,
        pagePath: path,
        durationSeconds: Math.max(0, Math.min(1800, Math.floor(seconds))),
        newSession: !wasTracked,
      },
    });
    if (error && !wasTracked) {
      window.sessionStorage.removeItem(TRACKED_KEY);
    }
  }, []);

  useEffect(() => {
    if (!ALLOWED_PATHS.has(pathname)) return;
    let lastSentAt = Date.now();
    void record(pathname, 0);

    const timer = window.setInterval(() => {
      const now = Date.now();
      const elapsed = Math.floor((now - lastSentAt) / 1000);
      if (elapsed >= 10) {
        lastSentAt = now;
        void record(pathname, elapsed);
      }
    }, 15000);

    const flush = () => {
      const elapsed = Math.floor((Date.now() - lastSentAt) / 1000);
      if (elapsed > 0) void record(pathname, elapsed);
    };
    window.addEventListener("pagehide", flush);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [pathname, record]);

  return null;
};