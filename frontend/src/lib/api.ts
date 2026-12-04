/**
 * The only place the frontend talks to the backend (Supabase, see /backend).
 *
 * - Public endpoints: `leads` and `journey` edge functions.
 * - Sandbox console: Supabase Auth (email link) plus row-level-secured tables and RPCs.
 *
 * Without NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY the site runs
 * in mock mode: the lead form validates and resolves without sending anything, and the
 * sandbox pages explain that the backend is not connected.
 */
import { createClient, type Session, type SupabaseClient } from "@supabase/supabase-js";

const SUPABASE_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/$/, "");
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

export const apiMode: "live" | "mock" = SUPABASE_URL && SUPABASE_KEY ? "live" : "mock";

let client: SupabaseClient | null = null;
function db(): SupabaseClient {
  if (apiMode === "mock") throw new Error("Backend is not connected.");
  client ??= createClient(SUPABASE_URL, SUPABASE_KEY);
  return client;
}

const fn = (name: string) => `${SUPABASE_URL}/functions/v1/${name}`;

async function postJson<T>(url: string, body: unknown): Promise<{ ok: true; data: T } | { ok: false; error: string }> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return { ok: false, error: (data as { error?: string }).error ?? "Something went wrong. Please try again." };
    return { ok: true, data: data as T };
  } catch {
    return { ok: false, error: "Network error. Check your connection and try again." };
  }
}

/* ---------------------------------- Leads ---------------------------------- */

export type LeadIntent = "sandbox" | "talk";

export type LeadInput = {
  intent: LeadIntent;
  name: string;
  workEmail: string;
  company: string;
  role: string;
  appCategory: string;
  monthlyUsers: string;
  message?: string;
  /** Optional calculator snapshot the visitor chose to attach. */
  estimate?: { mau: number; monthly: number };
  /** Honeypot. Must stay empty. */
  website?: string;
};

export type LeadResult = { ok: true; mode: "live" | "mock" } | { ok: false; error: string };

const FREE_MAIL = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.in",
  "yahoo.co.in",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "icloud.com",
  "rediffmail.com",
  "proton.me",
  "protonmail.com",
  "aol.com",
]);

export function validateWorkEmail(email: string): string | null {
  const value = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return "Enter a valid email address.";
  const domain = value.split("@")[1];
  if (FREE_MAIL.has(domain)) return "Use your work email so we can set up your sandbox.";
  return null;
}

export async function createLead(input: LeadInput): Promise<LeadResult> {
  const emailError = validateWorkEmail(input.workEmail);
  if (emailError) return { ok: false, error: emailError };
  if (!input.name.trim() || !input.company.trim()) {
    return { ok: false, error: "Name and company are required." };
  }
  if (apiMode === "mock") {
    await new Promise((r) => setTimeout(r, 500));
    return { ok: true, mode: "mock" };
  }
  const res = await postJson<{ ok: true }>(fn("leads"), input);
  return res.ok ? { ok: true, mode: "live" } : res;
}

/* ------------------------- Hosted journey (public) ------------------------- */

export type MatchedCard = {
  alias: string;
  name: string;
  joiningFee: string;
  annualFee: string;
  benefits: string[];
};

export type JourneyConfig = { company: string; brandColor: string; placement: string };
export type MatchProfile = { pincode: string; monthlyIncome: number; employment: "salaried" | "self_employed" };
export type ApplicationStatus = { reference: string; stage: number; declined: boolean; cardName: string };

const journey = <T>(partnerKey: string, action: string, payload: Record<string, unknown> = {}) =>
  postJson<T>(fn("journey"), { partnerKey, action, ...payload });

export const journeyApi = {
  config: (key: string) => journey<JourneyConfig>(key, "config"),
  offerClicked: (key: string) => journey<{ ok: true }>(key, "offer"),
  match: (key: string, profile: MatchProfile) =>
    journey<{ cards: MatchedCard[]; eligibleCount: number }>(key, "match", profile),
  apply: (key: string, card: MatchedCard) =>
    journey<ApplicationStatus>(key, "apply", { cardAlias: card.alias, cardName: card.name }),
  status: (key: string, reference: string) => journey<ApplicationStatus>(key, "status", { reference }),
};

/* ----------------------------- Sandbox console ----------------------------- */

export type Partner = {
  id: string;
  partner_key: string;
  company: string;
  contact_name: string | null;
  role: string | null;
  app_category: string | null;
  monthly_users: string | null;
  integration_level: "link" | "widget" | "api";
  placement: "post-salary-credit" | "home-banner" | "rewards-menu";
  brand_color: string;
};

export type SandboxApplication = {
  id: string;
  reference: string;
  card_alias: string;
  card_name: string;
  placement: string;
  source: "console" | "hosted";
  stage: number;
  declined: boolean;
  created_at: string;
};

export type SandboxEvent = {
  id: number;
  type: string;
  placement: string | null;
  detail: { reference?: string; card?: string; shown?: number; eligible?: number };
  created_at: string;
};

type Result<T> = { ok: true; data: T } | { ok: false; error: string };
const fail = (message?: string): { ok: false; error: string } => ({
  ok: false,
  error: message || "Something went wrong. Please try again.",
});

export const sandboxApi = {
  async session(): Promise<Session | null> {
    const { data } = await db().auth.getSession();
    return data.session;
  },

  onAuthChange(cb: (session: Session | null) => void): () => void {
    const { data } = db().auth.onAuthStateChange((_event, session) => cb(session));
    return () => data.subscription.unsubscribe();
  },

  async sendSignInLink(email: string, redirectTo: string): Promise<Result<null>> {
    const emailError = validateWorkEmail(email);
    if (emailError) return fail(emailError);
    const { error } = await db().auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: { emailRedirectTo: redirectTo },
    });
    return error ? fail(error.message) : { ok: true, data: null };
  },

  async signOut(): Promise<void> {
    await db().auth.signOut();
  },

  async partner(): Promise<Result<Partner | null>> {
    const { data, error } = await db().from("partners").select("*").maybeSingle();
    return error ? fail(error.message) : { ok: true, data: data as Partner | null };
  },

  async createPartner(input: {
    company: string;
    contact_name: string;
    role: string;
    app_category: string;
    monthly_users: string;
  }): Promise<Result<Partner>> {
    const { data, error } = await db().from("partners").insert(input).select("*").single();
    if (error) {
      return fail(
        error.code === "42501"
          ? "Sandbox accounts need a work email. Sign out and sign in with your company address."
          : error.message,
      );
    }
    return { ok: true, data: data as Partner };
  },

  async updatePartner(
    id: string,
    patch: Partial<Pick<Partner, "integration_level" | "placement" | "brand_color">>,
  ): Promise<Result<Partner>> {
    const { data, error } = await db().from("partners").update(patch).eq("id", id).select("*").single();
    return error ? fail(error.message) : { ok: true, data: data as Partner };
  },

  async applications(): Promise<Result<SandboxApplication[]>> {
    const { data, error } = await db()
      .from("sandbox_applications")
      .select("id, reference, card_alias, card_name, placement, source, stage, declined, created_at")
      .order("created_at", { ascending: false })
      .limit(200);
    return error ? fail(error.message) : { ok: true, data: (data ?? []) as SandboxApplication[] };
  },

  async events(): Promise<Result<SandboxEvent[]>> {
    const { data, error } = await db()
      .from("sandbox_events")
      .select("id, type, placement, detail, created_at")
      .order("id", { ascending: false })
      .limit(1000);
    return error ? fail(error.message) : { ok: true, data: (data ?? []) as SandboxEvent[] };
  },

  async startApplication(card: MatchedCard): Promise<Result<SandboxApplication>> {
    const { data, error } = await db().rpc("sandbox_start_application", {
      p_card_alias: card.alias,
      p_card_name: card.name,
    });
    return error ? fail(error.message) : { ok: true, data: data as SandboxApplication };
  },

  async advanceApplication(reference: string, decline = false): Promise<Result<SandboxApplication>> {
    const { data, error } = await db().rpc("sandbox_advance_application", {
      p_reference: reference,
      p_decline: decline,
    });
    return error ? fail(error.message) : { ok: true, data: data as SandboxApplication };
  },

  async reset(): Promise<Result<null>> {
    const { error } = await db().rpc("sandbox_reset");
    return error ? fail(error.message) : { ok: true, data: null };
  },
};
