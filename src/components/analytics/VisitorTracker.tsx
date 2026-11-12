import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { shouldStoreDetails } from "@/lib/visitor-privacy";
import { supabase } from "@/integrations/supabase/client";

const CONSENT_KEY = "visitor-analytics-consent-v1";
const COUNTRY_KEY = "visitor-analytics-country-v1";
const SESSION_KEY = "visitor-analytics-session-v1";
const TRACKED_KEY = "visitor-analytics-session-sent-v1";
const ALLOWED_PATHS = new Set(["/", "/academics", "/projects", "/achievements", "/contact"]);

interface CountryInfo {
  code: string;
  name: string;
}

function readConsent(): boolean | null {
  try {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    return saved === "yes" ? true : saved === "no" ? false : null;
  } catch {
    return null;
  }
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
  const [consent, setConsent] = useState<boolean | null>(readConsent);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const consentRef = useRef(consent);
  consentRef.current = consent;

  useEffect(() => {
    const openPreferences = () => setPreferencesOpen(true);
    window.addEventListener("open-privacy-preferences", openPreferences);
    return () => window.removeEventListener("open-privacy-preferences", openPreferences);
  }, []);

  const saveConsent = useCallback((allowed: boolean) => {
    try {
      window.localStorage.setItem(CONSENT_KEY, allowed ? "yes" : "no");
    } catch {
      // If browser storage is unavailable, the choice lasts only for this page view.
    }
    setConsent(allowed);
    setPreferencesOpen(false);
  }, []);

  const record = useCallback(async (path: string, seconds: number) => {
    if (!consentRef.current || !ALLOWED_PATHS.has(path)) return;
    const country = await detectCountry();
    if (!country || !consentRef.current) return;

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
        detailedConsent: shouldStoreDetails(true, country.code),
        newSession: !wasTracked,
      },
    });
    if (error && !wasTracked) {
      window.sessionStorage.removeItem(TRACKED_KEY);
    }
  }, []);

  useEffect(() => {
    if (consent !== true || !ALLOWED_PATHS.has(pathname)) return;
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
      if (elapsed > 0 && consentRef.current) void record(pathname, elapsed);
    };
    window.addEventListener("pagehide", flush);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [consent, pathname, record]);

  const showPanel = consent === null || preferencesOpen;
  if (!showPanel) return null;

  return (
    <aside
      role="dialog"
      aria-labelledby="privacy-title"
      aria-describedby="privacy-description"
      className="fixed bottom-24 left-4 right-4 z-[60] mx-auto max-w-xl border border-primary/30 bg-background/95 p-5 shadow-2xl backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-auto sm:mx-0"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p id="privacy-title" className="font-display text-base font-semibold text-foreground">
            Your privacy choices
          </p>
          <p id="privacy-description" className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Analytics are off unless you opt in. If enabled, ipapi.co receives your IP address to estimate your country. This site does not store your IP. Country and date are kept for up to 30 days; page and visit duration details are kept only for opted-in visitors from Singapore or Hong Kong.
          </p>
        </div>
      </div>
      {consent === null ? (
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => saveConsent(false)}>Decline</Button>
          <Button type="button" onClick={() => saveConsent(true)}>Allow anonymous analytics</Button>
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => saveConsent(!consent)}>
            {consent ? "Turn off analytics" : "Allow analytics"}
          </Button>
          <Button type="button" onClick={() => setPreferencesOpen(false)}>Done</Button>
        </div>
      )}
    </aside>
  );
};