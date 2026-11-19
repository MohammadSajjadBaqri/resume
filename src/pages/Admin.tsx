import { useCallback, useEffect, useMemo, useState } from "react";
import { Activity, Globe2, LogIn, LogOut, RefreshCw, ShieldCheck, Timer } from "lucide-react";
import { toast } from "sonner";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import type { Session } from "@supabase/supabase-js";

interface CountryDay {
  country_code: string;
  country_name: string;
  visit_date: string;
  visit_count: number;
}

interface PageActivity {
  [path: string]: { duration_seconds: number };
}

interface InteractionActivity {
  [path: string]: {
    [key: string]: { kind: "link" | "button" | "submit"; label: string; target: string; count: number };
  };
}

interface DetailedSession {
  country_code: string;
  country_name: string;
  first_seen_at: string;
  last_seen_at: string;
  duration_seconds: number;
  page_activity: PageActivity;
  interaction_activity?: InteractionActivity;
  isDemo?: boolean;
}

interface DashboardData {
  countries: CountryDay[];
  detailedSessions: DetailedSession[];
}

function formatDuration(seconds: number): string {
  const safeSeconds = Math.max(0, seconds);
  const minutes = Math.floor(safeSeconds / 60);
  const remainder = safeSeconds % 60;
  return minutes ? `${minutes}m ${remainder}s` : `${remainder}s`;
}

function formatDate(value: string): string {
  return new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

const DEMO_SESSION: DetailedSession = {
  country_code: "XX",
  country_name: "Sample region",
  first_seen_at: "demo",
  last_seen_at: "demo",
  duration_seconds: 154,
  page_activity: {
    "/projects": { duration_seconds: 96 },
    "/projects/agrisoter": { duration_seconds: 58 },
  },
  interaction_activity: {
    "/projects": {
      "link:View project:/projects/agrisoter": { kind: "link", label: "View project", target: "/projects/agrisoter", count: 2 },
    },
  },
  isDemo: true,
};

const Admin = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [accessDenied, setAccessDenied] = useState(false);
  const [showDemoSession, setShowDemoSession] = useState(false);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setAuthReady(true);
    });
    void supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthReady(true);
    });
    return () => subscription.unsubscribe();
  }, []);

  const loadDashboard = useCallback(async () => {
    if (!session) return;
    setLoading(true);
    setAccessDenied(false);
    const { data, error } = await supabase.functions.invoke("visitor-analytics", { body: { action: "dashboard" } });
    setLoading(false);
    if (error) {
      const message = error.message.toLowerCase();
      if (message.includes("403") || message.includes("not authorized")) setAccessDenied(true);
      else toast.error("Visitor data could not be loaded. Please try again.");
      setDashboard(null);
      return;
    }
    if (data?.error) {
      setAccessDenied(String(data.error).toLowerCase().includes("not authorized"));
      toast.error(String(data.error));
      setDashboard(null);
      return;
    }
    setDashboard(data as DashboardData);
  }, [session]);

  useEffect(() => {
    if (session) void loadDashboard();
    else {
      setDashboard(null);
      setAccessDenied(false);
    }
  }, [session, loadDashboard]);

  const totals = useMemo(() => {
    const visits = dashboard?.countries.reduce((sum, row) => sum + row.visit_count, 0) ?? 0;
    const countryCodes = new Set(dashboard?.countries.map((row) => row.country_code) ?? []);
    return { visits, countries: countryCodes.size, detailed: dashboard?.detailedSessions.length ?? 0 };
  }, [dashboard]);

  const signIn = async () => {
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    if (result.error) toast.error("Google sign-in could not start. Please try again.");
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) toast.error("Sign-out failed. Please try again.");
    setDashboard(null);
  };

  return (
    <Layout>
      <section className="min-h-screen py-16">
        <div className="container mx-auto max-w-6xl px-4">
          {session && dashboard && !accessDenied && <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-3 flex items-center gap-2 font-display text-sm text-primary">
                <ShieldCheck className="h-4 w-4" /> PRIVATE AREA
              </p>
              <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">Visitor overview</h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Visitor activity from the last 365 days.
              </p>
            </div>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => void loadDashboard()} disabled={loading} aria-label="Refresh visitor data">
                <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              </Button>
              <Button type="button" variant="outline" onClick={() => void signOut()}>
                <LogOut className="mr-2 h-4 w-4" /> Sign out
              </Button>
            </div>
          </div>}

          {!authReady ? (
            <p className="py-12 text-center text-muted-foreground">Checking sign-in…</p>
          ) : !session ? (
            <div className="border-y border-border/60 py-12 text-center">
              <h2 className="font-display text-xl font-semibold">Sign in to continue</h2>
              <Button type="button" className="mt-6" onClick={() => void signIn()}>
                <LogIn className="mr-2 h-4 w-4" /> Continue with Google
              </Button>
            </div>
          ) : accessDenied ? (
            <div className="border-y border-destructive/30 py-12 text-center">
              <ShieldCheck className="mx-auto mb-4 h-8 w-8 text-destructive" />
              <h2 className="font-display text-xl font-semibold">Access not permitted</h2>
              <Button type="button" variant="outline" className="mt-6" onClick={() => void signOut()}>
                <LogOut className="mr-2 h-4 w-4" /> Sign out
              </Button>
            </div>
          ) : !dashboard ? (
            <p className="py-12 text-center text-muted-foreground">{loading ? "Loading…" : "Unable to load this page."}</p>
          ) : (
            <>
              <div className="grid gap-6 border-y border-border/60 py-7 sm:grid-cols-3">
                <div className="flex items-center gap-4">
                  <Globe2 className="h-6 w-6 text-primary" />
                  <div><p className="text-2xl font-semibold">{totals.countries}</p><p className="text-sm text-muted-foreground">Countries represented</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <Activity className="h-6 w-6 text-secondary" />
                  <div><p className="text-2xl font-semibold">{totals.visits}</p><p className="text-sm text-muted-foreground">Country-level visits</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <Timer className="h-6 w-6 text-primary" />
                  <div><p className="text-2xl font-semibold">{totals.detailed}</p><p className="text-sm text-muted-foreground">Advanced tracking sessions</p></div>
                </div>
              </div>

              <section className="py-9">
                <div className="mb-5 flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-xl font-semibold">Countries by date</h2>
                  <span className="text-xs text-muted-foreground">365-day window</span>
                </div>
                <div className="overflow-x-auto border-y border-border/50">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead className="text-xs text-muted-foreground"><tr><th className="py-3 pr-4 font-medium">Country</th><th className="py-3 pr-4 font-medium">Date</th><th className="py-3 text-right font-medium">Visits</th></tr></thead>
                    <tbody>
                      {dashboard?.countries.map((row, index) => (
                        <tr key={`${row.country_code}-${row.visit_date}-${index}`} className="border-t border-border/30">
                          <td className="py-3 pr-4">{row.country_name} <span className="text-muted-foreground">({row.country_code})</span></td>
                          <td className="py-3 pr-4 text-muted-foreground">{new Date(`${row.visit_date}T00:00:00`).toLocaleDateString()}</td>
                          <td className="py-3 text-right tabular-nums">{row.visit_count}</td>
                        </tr>
                      ))}
                      {!loading && dashboard.countries.length === 0 && <tr><td colSpan={3} className="py-8 text-center text-muted-foreground">No visits recorded yet.</td></tr>}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="pb-12">
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
                  <div className="flex flex-wrap items-baseline gap-4">
                    <h2 className="font-display text-xl font-semibold">Detailed sessions</h2>
                    <span className="text-xs text-muted-foreground">Advanced tracking for eligible regions only</span>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    aria-expanded={showDemoSession}
                    onClick={() => setShowDemoSession((shown) => !shown)}
                  >
                    {showDemoSession ? "Hide demo" : "Preview advanced session"}
                  </Button>
                </div>
                {showDemoSession && (
                  <p role="note" className="mb-4 text-xs text-muted-foreground">
                    Sample only: this synthetic session is shown for preview and is never sent to or stored in analytics.
                  </p>
                )}
                <div className="space-y-4">
                  {(showDemoSession ? [DEMO_SESSION, ...dashboard.detailedSessions] : dashboard.detailedSessions).map((entry, index) => (
                    <article key={`${entry.isDemo ? "demo" : entry.first_seen_at}-${index}`} className="border-y border-border/50 py-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="font-medium">
                          Advanced-region session
                          {entry.isDemo && <span className="ml-2 rounded border border-primary/30 px-2 py-0.5 text-xs text-primary">DEMO</span>}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {entry.isDemo ? "Sample data · not stored" : formatDate(entry.first_seen_at)}
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                        <span>Total: {formatDuration(entry.duration_seconds)}</span>
                        {Object.entries(entry.page_activity ?? {}).map(([path, details]) => (
                          <span key={path}>{path}: {formatDuration(details.duration_seconds)}</span>
                        ))}
                      </div>
                      {Object.entries(entry.interaction_activity ?? {}).map(([path, interactions]) => (
                        <div key={path} className="mt-3 flex flex-wrap gap-2">
                          {Object.entries(interactions).map(([key, details]) => (
                            <span key={key} className="rounded border border-border/50 px-2 py-1 text-xs text-muted-foreground">
                              {details.kind}: {details.label} · {details.target} · {details.count}
                            </span>
                          ))}
                        </div>
                      ))}
                    </article>
                  ))}
                  {!loading && dashboard.detailedSessions.length === 0 && !showDemoSession && <p className="py-6 text-sm text-muted-foreground">No detailed sessions recorded.</p>}
                </div>
              </section>
            </>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Admin;