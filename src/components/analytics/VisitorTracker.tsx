import { useCallback, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { detectVisitorLocation } from "@/lib/visitor-location";
import { shouldStoreDetails } from "@/lib/visitor-privacy";

const SESSION_KEY = "visitor-analytics-session-v1";
const TRACKED_KEY = "visitor-analytics-session-sent-v1";
const ALLOWED_PATHS = new Set([
  "/", "/academics", "/projects", "/projects/agrisoter", "/projects/aerovictors",
  "/achievements", "/contact", "/privacy-policy",
]);

function getSessionId(): string {
  const stored = window.sessionStorage.getItem(SESSION_KEY);
  if (stored) return stored;
  const id = crypto.randomUUID();
  window.sessionStorage.setItem(SESSION_KEY, id);
  return id;
}

export const VisitorTracker = () => {
  const { pathname } = useLocation();

  const record = useCallback(async (path: string, seconds: number) => {
    if (!ALLOWED_PATHS.has(path)) return;
    const country = await detectVisitorLocation();
    if (!country) return;

    const sessionId = getSessionId();
    const wasTracked = window.sessionStorage.getItem(TRACKED_KEY) === "yes";
    if (!wasTracked) window.sessionStorage.setItem(TRACKED_KEY, "yes");

    const { error } = await supabase.functions.invoke("visitor-analytics", {
      body: {
        action: "record",
        sessionId,
        countryCode: country.countryCode,
        countryName: country.countryName,
        pagePath: path,
        durationSeconds: Math.max(0, Math.min(1800, Math.floor(seconds))),
        detailedConsent: shouldStoreDetails(country.countryCode),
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