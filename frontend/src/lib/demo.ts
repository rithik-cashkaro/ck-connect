/**
 * Data and rule for the public demo only.
 * Card names and fees are from the Great.cards catalogue (read 3 Dec 2026).
 * The matching rule is illustrative. The live product uses the matching engine.
 */

export type DemoCard = {
  id: string;
  name: string;
  fee: string;
};

const cards: Record<string, DemoCard> = {
  sbiCashback: {
    id: "sbi-cashback-credit-card",
    name: "SBI Cashback Credit Card",
    fee: "₹999 + GST a year",
  },
  hdfcMillennia: {
    id: "hdfc-millenia-credit-card",
    name: "HDFC Millennia Credit Card",
    fee: "₹1,000 + GST a year",
  },
  amazonIcici: {
    id: "icici-amazon-pay-credit-card",
    name: "Amazon Pay ICICI Bank Credit Card",
    fee: "No joining or annual fee",
  },
  idfcMillennia: {
    id: "idfc-first-millennia-credit-card",
    name: "IDFC FIRST Millennia Credit Card",
    fee: "No joining or annual fee",
  },
  axisMyZone: {
    id: "axis-bank-myzone-credit-card",
    name: "Axis MyZone Credit Card",
    fee: "No joining or annual fee",
  },
};

export type Employment = "salaried" | "self-employed" | "not-working";

export type MatchResult = { cards: DemoCard[]; hidden: number; reason: string };

export function demoMatch(employment: Employment, monthlyIncome: number): MatchResult {
  if (employment === "not-working" || monthlyIncome < 25_000) {
    return {
      cards: [cards.idfcMillennia],
      hidden: 4,
      reason: "Showing one entry-level card. Others are hidden because approval looks unlikely.",
    };
  }
  if (monthlyIncome < 50_000) {
    return {
      cards: [cards.idfcMillennia, cards.axisMyZone],
      hidden: 3,
      reason: "Showing two cards with a fair chance of approval.",
    };
  }
  return {
    cards: [cards.sbiCashback, cards.hdfcMillennia, cards.amazonIcici],
    hidden: 2,
    reason: "Showing the three strongest matches for this profile.",
  };
}

export const applicationStages = [
  { label: "Submitted", event: "application.started" },
  { label: "Bank verification", event: "application.verified" },
  { label: "Approved", event: "application.approved" },
  { label: "Card dispatched", event: "card.dispatched" },
] as const;
