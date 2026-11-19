import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3.25.76";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { normalizeVisitorPath, shouldStoreDetails } from "./privacy.ts";

const responseHeaders = { ...corsHeaders, "Content-Type": "application/json" };
const allowedOrigins = Deno.env.get("ALLOWED_ORIGINS");

function requiredEnv(name: string): string {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`Missing required configuration: ${name}`);
  return value;
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: responseHeaders });
}

const recordSchema = z.object({
  action: z.literal("record"),
  sessionId: z.string().uuid(),
  countryCode: z.string().regex(/^[A-Za-z]{2}$/),
  countryName: z.string().trim().min(1).max(80),
  pagePath: z.string().max(50),
  durationSeconds: z.number().int().min(0).max(1800),
  newSession: z.boolean().optional(),
  detailedConsent: z.boolean().optional(),
  interaction: z.object({
    kind: z.enum(["link", "button", "submit"]),
    label: z.string().trim().min(1).max(80),
    target: z.string().trim().min(1).max(120),
  }).optional(),
});

const dashboardSchema = z.object({ action: z.literal("dashboard") }).strict();
const adminStatusSchema = z.object({ action: z.literal("admin-status") }).strict();
const requestSchema = z.discriminatedUnion("action", [recordSchema, dashboardSchema, adminStatusSchema]);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: responseHeaders });
  if (req.method !== "POST") return jsonResponse({ error: "Method not allowed" }, 405);

  const origin = req.headers.get("Origin");
  if (allowedOrigins && origin && !allowedOrigins.split(",").map((item) => item.trim()).includes(origin)) {
    return jsonResponse({ error: "Origin not allowed" }, 403);
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON body" }, 400);
  }
  const parsed = requestSchema.safeParse(payload);
  if (!parsed.success) {
    console.warn("Invalid analytics request fields", parsed.error.issues.map(({ code, path }) => ({ code, path })));
    return jsonResponse({ error: "Invalid analytics request" }, 400);
  }

  try {
    const supabaseUrl = requiredEnv("SUPABASE_URL");

    if (parsed.data.action === "admin-status") {
      const authHeader = req.headers.get("Authorization");
      if (!authHeader?.startsWith("Bearer ")) return jsonResponse({ isAdmin: false });

      const token = authHeader.slice("Bearer ".length);
      const authClient = createClient(supabaseUrl, requiredEnv("SUPABASE_ANON_KEY"), {
        global: { headers: { Authorization: authHeader } },
        auth: { persistSession: false, autoRefreshToken: false },
      });
      const { data: claimsData, error: claimsError } = await authClient.auth.getClaims(token);
      const email = claimsData?.claims?.email;
      const adminEmail = requiredEnv("ADMIN_EMAIL").trim().toLowerCase();
      const isAdmin = !claimsError && typeof email === "string" && email.trim().toLowerCase() === adminEmail;
      return jsonResponse({ isAdmin });
    }

    const serviceKey = requiredEnv("SUPABASE_SERVICE_ROLE_KEY");
    const serviceClient = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    if (parsed.data.action === "record") {
      const input = parsed.data;
      const pagePath = normalizeVisitorPath(input.pagePath);
      if (!pagePath) return jsonResponse({ error: "Invalid page path" }, 400);
      const detailed = shouldStoreDetails(input.countryCode);
      const { error } = await serviceClient.rpc("record_visitor_session", {
        _session_id: input.sessionId,
        _country_code: input.countryCode.toUpperCase(),
        _country_name: input.countryName,
        _page_path: pagePath,
        _duration_seconds: input.durationSeconds,
        _detailed: detailed,
        _is_new_session: input.newSession ?? false,
        _interaction: input.interaction ?? null,
      });
      if (error) return jsonResponse({ error: "Unable to record analytics" }, 500);
      return jsonResponse({ ok: true });
    }

    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) return jsonResponse({ error: "Sign in required" }, 401);
    const token = authHeader.slice("Bearer ".length);
    const anonKey = requiredEnv("SUPABASE_ANON_KEY");
    const authClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: claimsData, error: claimsError } = await authClient.auth.getClaims(token);
    const email = claimsData?.claims?.email;
    const adminEmail = requiredEnv("ADMIN_EMAIL").trim().toLowerCase();
    if (claimsError || typeof email !== "string" || email.trim().toLowerCase() !== adminEmail) {
      return jsonResponse({ error: "This Google account is not authorized to view visitor analytics" }, 403);
    }

    const since = new Date(Date.now() - 365 * 24 * 60 * 60 * 1000);
    const dateSince = since.toISOString().slice(0, 10);
    const [countryResult, detailResult] = await Promise.all([
      serviceClient.from("visitor_country_daily")
        .select("country_code,country_name,visit_date,visit_count")
        .gte("visit_date", dateSince)
        .order("visit_date", { ascending: false })
        .order("visit_count", { ascending: false })
        .limit(2000),
      serviceClient.from("visitor_sessions_detailed")
        .select("country_code,country_name,first_seen_at,last_seen_at,duration_seconds,page_activity,interaction_activity")
        .gte("first_seen_at", since.toISOString())
        .order("first_seen_at", { ascending: false })
        .limit(500),
    ]);

    if (countryResult.error || detailResult.error) return jsonResponse({ error: "Unable to load visitor analytics" }, 500);
    return jsonResponse({ countries: countryResult.data ?? [], detailedSessions: detailResult.data ?? [] });
  } catch {
    return jsonResponse({ error: "Analytics service is temporarily unavailable" }, 500);
  }
});