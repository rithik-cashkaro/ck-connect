/** Revenue estimate maths. Pure functions so the backend can reuse the same contract. */

export type CalcInputs = {
  /** Monthly active users of the partner app. */
  mau: number;
  /** % of users who tap the card offer in a month. */
  tapRate: number;
  /** % of tappers who start an application. */
  applyRate: number;
  /** % of applicants approved by the issuer. */
  approvalRate: number;
  /** Partner earning per approved card, in rupees. Illustrative until commercials are agreed. */
  sharePerCard: number;
};

export type CalcResult = {
  taps: number;
  applications: number;
  approvals: number;
  monthly: number;
  yearly: number;
  per1000Users: number;
};

export type Preset = {
  id: "finance" | "commerce" | "general";
  label: string;
  hint: string;
  tapRate: number;
  applyRate: number;
  approvalRate: number;
};

/**
 * Starting points only. These are planning assumptions, not measured results.
 * TODO(business): replace with observed funnel rates by app category once pilots are live.
 */
export const presets: Preset[] = [
  {
    id: "finance",
    label: "Salary, tax or finance app",
    hint: "Users with visible income and clear intent",
    tapRate: 3,
    applyRate: 12,
    approvalRate: 25,
  },
  {
    id: "commerce",
    label: "Travel or commerce app",
    hint: "Spending users, weaker income signal",
    tapRate: 2,
    applyRate: 8,
    approvalRate: 20,
  },
  {
    id: "general",
    label: "General utility app",
    hint: "Broad audience, low intent",
    tapRate: 1,
    applyRate: 5,
    approvalRate: 15,
  },
];

export const defaultInputs: CalcInputs = {
  mau: 1_000_000,
  tapRate: presets[0].tapRate,
  applyRate: presets[0].applyRate,
  approvalRate: presets[0].approvalRate,
  sharePerCard: 800,
};

const clamp = (n: number, min: number, max: number) =>
  Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min;

export function estimate(raw: CalcInputs): CalcResult {
  const mau = clamp(raw.mau, 0, 1_000_000_000);
  const taps = (mau * clamp(raw.tapRate, 0, 100)) / 100;
  const applications = (taps * clamp(raw.applyRate, 0, 100)) / 100;
  const approvals = (applications * clamp(raw.approvalRate, 0, 100)) / 100;
  const monthly = approvals * clamp(raw.sharePerCard, 0, 1_000_000);
  return {
    taps,
    applications,
    approvals,
    monthly,
    yearly: monthly * 12,
    per1000Users: mau > 0 ? (monthly / mau) * 1000 : 0,
  };
}

export type Verdict = { level: "small" | "meaningful" | "major"; text: string };

export function verdict(monthly: number): Verdict {
  if (monthly >= 2_500_000) {
    return {
      level: "major",
      text: "This is a real revenue line. It justifies the embedded widget and a named owner on your side.",
    };
  }
  if (monthly >= 500_000) {
    return {
      level: "meaningful",
      text: "Meaningful for a mid-size team. Start with the widget on one high-intent screen and measure for 60 days.",
    };
  }
  return {
    level: "small",
    text: "At this size it is a side line. Start with the hosted link, which needs no engineering, and see what the numbers say.",
  };
}

export const formatInr = (n: number) =>
  "₹" + Math.round(n).toLocaleString("en-IN");

export const formatCount = (n: number) => Math.round(n).toLocaleString("en-IN");

/** Compact Indian format for headlines: ₹7.2 lakh, ₹1.4 crore. */
export function formatInrCompact(n: number): string {
  const v = Math.round(n);
  if (v >= 10_000_000) return `₹${(v / 10_000_000).toFixed(v >= 100_000_000 ? 0 : 1)} crore`;
  if (v >= 100_000) return `₹${(v / 100_000).toFixed(v >= 1_000_000 ? 0 : 1)} lakh`;
  return formatInr(v);
}
