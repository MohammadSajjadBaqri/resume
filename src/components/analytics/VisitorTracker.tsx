import { useCallback, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { detectVisitorLocation } from "@/lib/visitor-location";
import { normalizeVisitorPath, shouldStoreDetails } from "@/lib/visitor-privacy";

const SESSION_KEY = "visitor-analytics-session-v1";
const TRACKED_KEY = "visitor-analytics-session-sent-v1";
const MAX_LABEL_LENGTH = 80;

type InteractionKind = "link" | "button" | "submit";
interface Interaction {
  kind: InteractionKind;
  label: string;
  target: string;
}

function getSessionId(): string {
  const stored = window.sessionStorage.getItem(SESSION_KEY);
  if (stored) return stored;
  const id = crypto.randomUUID();
  window.sessionStorage.setItem(SESSION_KEY, id);
  return id;
}

function cleanInteractionText(value: string | null | undefined): string {
  return (value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_LABEL_LENGTH);
}

function sanitizeTarget(value: string | null | undefined): string {
  if (!value) return "unknown";
  if (value.startsWith("#")) return "section";
  try {
    const url = new URL(value, window.location.origin);
    if (url.origin === window.location.origin) return url.pathname || "/";
    return url.hostname.slice(0, 120);
  } catch {
    return "unknown";
  }
}

export const VisitorTracker = () => {
  const { pathname } = useLocation();

  const record = useCallback(async (path: string, seconds: number, interaction?: Interaction) => {
    const pagePath = normalizeVisitorPath(path);
    if (!pagePath) return;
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
        pagePath,
        durationSeconds: Math.max(0, Math.min(1800, Math.floor(seconds))),
        detailedConsent: shouldStoreDetails(country.countryCode),
        newSession: !wasTracked,
        interaction,
      },
    });
    if (error && !wasTracked) {
      window.sessionStorage.removeItem(TRACKED_KEY);
    }
  }, []);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const element = target.closest("a, button, [role='button'], input[type='submit'], input[type='button']");
      if (!(element instanceof HTMLElement)) return;

      const kind: InteractionKind = element instanceof HTMLAnchorElement
        ? "link"
        : element instanceof HTMLButtonElement && element.type === "submit"
          ? "submit"
          : "button";
      const label = cleanInteractionText(
        element.getAttribute("aria-label")
        ?? element.textContent
        ?? element.getAttribute("title")
      );
      const rawTarget = element instanceof HTMLAnchorElement
        ? element.href
        : element.id || element.getAttribute("name") || "button";
      void record(pathname, 0, {
        kind,
        label: label || kind,
        target: sanitizeTarget(rawTarget),
      });
    };

    const handleSubmit = (event: SubmitEvent) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      const name = cleanInteractionText(form.getAttribute("aria-label") ?? form.id);
      void record(pathname, 0, {
        kind: "submit",
        label: name || "form",
        target: sanitizeTarget(form.action || "submit"),
      });
    };

    document.addEventListener("click", handleClick, true);
    document.addEventListener("submit", handleSubmit, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      document.removeEventListener("submit", handleSubmit, true);
    };
  }, [pathname, record]);

  useEffect(() => {
    const pagePath = normalizeVisitorPath(pathname);
    if (!pagePath) return;
    let lastSentAt = Date.now();
    void record(pagePath, 0);

    const timer = window.setInterval(() => {
      const now = Date.now();
      const elapsed = Math.floor((now - lastSentAt) / 1000);
      if (elapsed >= 10) {
        lastSentAt = now;
        void record(pagePath, elapsed);
      }
    }, 15000);

    const flush = () => {
      const elapsed = Math.floor((Date.now() - lastSentAt) / 1000);
      if (elapsed > 0) void record(pagePath, elapsed);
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