import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";
import { cors, isWorkEmail, json, str } from "../_shared/http.ts";

// POST /functions/v1/leads  (public). Contract: docs/api-contract.md
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  // Honeypot: real visitors never fill this field.
  if (str(body.website, 10)) return json({ ok: true });

  const intent = body.intent === "talk" ? "talk" : "sandbox";
  const name = str(body.name, 120);
  const workEmail = str(body.workEmail, 200).toLowerCase();
  const company = str(body.company, 160);
  if (!name || !company) return json({ error: "Name and company are required." }, 422);
  if (!isWorkEmail(workEmail)) return json({ error: "A work email is required." }, 422);

  // Light abuse guard: at most 5 requests per email per hour.
  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { count } = await db
    .from("leads")
    .select("id", { count: "exact", head: true })
    .eq("work_email", workEmail)
    .gte("created_at", since);
  if ((count ?? 0) >= 5) return json({ error: "Too many requests. Please try again later." }, 429);

  const est = body.estimate as { mau?: unknown; monthly?: unknown } | undefined;
  const estimate =
    est && Number.isFinite(Number(est.mau)) && Number.isFinite(Number(est.monthly))
      ? { mau: Math.round(Number(est.mau)), monthly: Math.round(Number(est.monthly)) }
      : null;

  const { error } = await db.from("leads").insert({
    intent,
    name,
    work_email: workEmail,
    company,
    role: str(body.role, 80) || null,
    app_category: str(body.appCategory, 80) || null,
    monthly_users: str(body.monthlyUsers, 40) || null,
    message: str(body.message, 2000) || null,
    estimate,
  });
  if (error) {
    console.error("lead insert failed", error.message);
    return json({ error: "Could not save the request." }, 500);
  }
  return json({ ok: true }, 201);
});
