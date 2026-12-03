import type { Metadata } from "next";
import { Suspense } from "react";
import { LeadForm } from "@/components/lead-form";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Get access",
  description: "Open a sandbox with a work email, or talk to the Connect team about commercials and timelines.",
};

const expectations = [
  { title: "Sandbox", body: "Test credentials, sample cards and simulated approvals, so your team can see the full loop." },
  { title: "A first call", body: "Thirty minutes: your users, a revenue estimate and where the offer should sit." },
  { title: "A dated plan", body: "What your legal team reviews, what we handle with issuers, and a target go-live date." },
] as const;

export default function GetAccessPage() {
  return (
    <>
      <PageHero
        label="Get access"
        title="Start with a sandbox, or a conversation"
        intro="The sandbox is open to anyone with a work email. Commercial terms are agreed per partner, so for pricing and timelines, talk to us."
      />
      <Container className="grid gap-12 py-14 lg:grid-cols-[1fr_1.4fr]">
        <ul className="space-y-6">
          {expectations.map((e, i) => (
            <li key={e.title} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-50 font-mono text-sm font-semibold text-brand">0{i + 1}</span>
              <div>
                <h2 className="font-display text-xl font-bold text-ink">{e.title}</h2>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{e.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <Suspense fallback={<div className="min-h-96 rounded-3xl border border-line bg-surface" aria-busy="true" />}>
          <LeadForm />
        </Suspense>
      </Container>
    </>
  );
}
