import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";
import { cors, json, str } from "../_shared/http.ts";
import { callTool } from "../_shared/greatcards.ts";

// POST /functions/v1/journey  (public, sandbox only)
// Powers the hosted test journey. Every call carries a sandbox partner key.
// Nothing a visitor types (PIN code, income) is stored: it is passed to Great.cards
// for the eligibility check and discarded.
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});

const MAX_APPS = 200;
const MAX_EVENTS = 5000;
const cache = new Map<string, { at: number; value: unknown }>();

type Partner = { id: string; placement: string; brand_color: string; company: string };

async function partnerFor(key: string): Promise<Partner | null> {
  if (!/^pk_test_[0-9a-f]{20}$/.test(key)) return null;
  const { data } = await db.from("partners").select("id, placement, brand_color, company").eq("partner_key", key).maybeSingle();
  return data;
}

async function underEventLimit(partnerId: string): Promise<boolean> {
  const { count } = await db.from("sandbox_events").select("id", { count: "exact", head: true }).eq("partner_id", partnerId);
  return (count ?? 0) < MAX_EVENTS;
}

async function logEvent(p: Partner, type: string, applicationId: string | null, detail: Record<string, unknown>) {
  await db.from("sandbox_events").insert({ partner_id: p.id, application_id: applicationId, type, placement: p.placement, detail });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  const partner = await partnerFor(str(body.partnerKey, 40));
  if (!partner) return json({ error: "Unknown sandbox partner key." }, 404);
  const action = str(body.action, 20);

  if (action === "config") {
    return json({ company: partner.company, brandColor: partner.brand_color, placement: partner.placement });
  }

  if (action === "offer") {
    if (await underEventLimit(partner.id)) await logEvent(partner, "offer.clicked", null, {});
    return json({ ok: true });
  }

  if (action === "match") {
    const pincode = str(body.pincode, 6);
    const employment = body.employment === "self_employed" ? "self_employed" : "salaried";
    const monthly = Math.max(0, Math.min(Number(body.monthlyIncome) || 0, 10_000_000));
    if (!/^\d{6}$/.test(pincode)) return json({ error: "Enter a 6-digit PIN code." }, 422);

    const annual = String(Math.round(monthly * 12));
    const key = `${pincode}|${annual}|${employment}`;
    let result = cache.get(key);
    if (!result || Date.now() - result.at > 10 * 60 * 1000) {
      try {
        const value = await callTool("check_eligibility", { pincode, annual_income: annual, employment_status: employment });
        result = { at: Date.now(), value };
        cache.set(key, result);
        if (cache.size > 200) cache.delete(cache.keys().next().value!);
      } catch (e) {
        console.error("eligibility failed", (e as Error).message);
        return json({ error: "Card matching is unavailable right now. Please try again." }, 502);
      }
    }
    const v = result.value as { eligible_cards_count?: number; eligible_cards?: any[] };
    const cards = (v.eligible_cards ?? [])
      .filter((c) => !c.invite_only)
      .slice(0, 3)
      .map((c) => ({
        alias: String(c.card_alias),
        name: String(c.name).trim(),
        joiningFee: String(c.joining_fee ?? ""),
        annualFee: String(c.annual_fee ?? ""),
        benefits: [...new Set((c.key_benefits ?? []).map((b: unknown) => String(b).trim()))].slice(0, 2),
      }));
    if (await underEventLimit(partner.id)) {
      await logEvent(partner, "match.completed", null, { shown: cards.length, eligible: v.eligible_cards_count ?? cards.length });
    }
    return json({ cards, eligibleCount: v.eligible_cards_count ?? cards.length });
  }

  if (action === "apply") {
    const alias = str(body.cardAlias, 120);
    const name = str(body.cardName, 160);
    if (!alias || !name) return json({ error: "Card is required." }, 422);
    const { count } = await db.from("sandbox_applications").select("id", { count: "exact", head: true }).eq("partner_id", partner.id);
    if ((count ?? 0) >= MAX_APPS) return json({ error: "Sandbox limit reached. Reset the sandbox in the console." }, 429);
    const { data: app, error } = await db
      .from("sandbox_applications")
      .insert({ partner_id: partner.id, card_alias: alias, card_name: name, placement: partner.placement, source: "hosted" })
      .select("id, reference, stage, declined, card_name")
      .single();
    if (error || !app) return json({ error: "Could not start the application." }, 500);
    await logEvent(partner, "application.started", app.id, { reference: app.reference, card: app.card_name });
    return json({ reference: app.reference, stage: app.stage, declined: app.declined, cardName: app.card_name });
  }

  if (action === "status") {
    const reference = str(body.reference, 20);
    const { data: app } = await db
      .from("sandbox_applications")
      .select("reference, stage, declined, card_name")
      .eq("partner_id", partner.id)
      .eq("reference", reference)
      .maybeSingle();
    if (!app) return json({ error: "Application not found." }, 404);
    return json({ reference: app.reference, stage: app.stage, declined: app.declined, cardName: app.card_name });
  }

  return json({ error: "Unknown action." }, 400);
});
