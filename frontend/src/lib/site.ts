/**
 * Single source of truth for product name, public figures and copy constants.
 * Every figure here must have a source. Do not add numbers without one.
 */

export const site = {
  name: "CashKaro Connect",
  shortName: "Connect",
  parent: "CashKaro",
  tagline: "Credit cards inside your product. No bank team needed.",
  description:
    "CashKaro Connect lets consumer apps offer credit cards to their users with one integration. We bring the banks, the application journey and the support.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://connect.cashkaro.com",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
} as const;

/** Source: great.cards homepage, "20 Banks, 150+ Credit Cards" (read 3 Dec 2026). */
export const stats = [
  { value: "20", label: "Banks", caption: "On the Great.cards catalogue" },
  { value: "150+", label: "Credit cards", caption: "Compared and kept current" },
  { value: "0", label: "Bank integrations you build", caption: "You integrate once, with us" },
] as const;

/**
 * Issuers with cards in the Great.cards catalogue (read via the catalogue API, 3 Dec 2026).
 * This is catalogue coverage, not a statement of sourcing agreements.
 * TODO(business): replace with the confirmed list of issuers live for partner sourcing.
 */
export const issuers = [
  "SBI Card",
  "HDFC Bank",
  "Axis Bank",
  "ICICI Bank",
  "HSBC",
  "IDFC FIRST Bank",
  "Kotak Mahindra Bank",
  "IndusInd Bank",
  "YES BANK",
  "RBL Bank",
  "Standard Chartered",
  "AU Small Finance Bank",
  "BOBCARD",
  "American Express",
] as const;

export const nav = [
  { href: "/#platform", label: "Platform" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/calculator", label: "Calculator" },
  { href: "/demo", label: "Live demo" },
  { href: "/docs", label: "Docs" },
  { href: "/sandbox", label: "Sandbox" },
] as const;

export const appCategories = [
  "Payroll and HR",
  "Employee benefits",
  "Tax filing",
  "Expense and invoicing",
  "Housing and communities",
  "Travel",
  "Jobs and careers",
  "Education",
  "Other",
] as const;

export const userBands = [
  "Under 1 lakh",
  "1 to 10 lakh",
  "10 to 50 lakh",
  "50 lakh to 1 crore",
  "Over 1 crore",
] as const;
