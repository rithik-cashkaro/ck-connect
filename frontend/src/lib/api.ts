/**
 * The only place the frontend talks to the backend.
 *
 * The backend lives in /backend and is not built yet. Until NEXT_PUBLIC_API_BASE_URL
 * is set, calls run in mock mode: they validate input, wait briefly and resolve
 * without sending or storing anything. The contract is in /docs/api-contract.md.
 */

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
};

export type LeadResult = { ok: true; mode: "live" | "mock" } | { ok: false; error: string };

const BASE = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ?? "";

export const apiMode: "live" | "mock" = BASE ? "live" : "mock";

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

  try {
    const res = await fetch(`${BASE}/v1/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (!res.ok) {
      return { ok: false, error: "We could not submit this right now. Please try again." };
    }
    return { ok: true, mode: "live" };
  } catch {
    return { ok: false, error: "Network error. Check your connection and try again." };
  }
}
