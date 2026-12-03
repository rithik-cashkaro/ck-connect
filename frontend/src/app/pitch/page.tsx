import type { Metadata } from "next";
import { PrintButton } from "@/components/print-button";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "One-page brief",
  description: "A one-page brief on CashKaro Connect for founders, business heads and product leaders.",
};

const blocks = [
  {
    label: "The gap",
    body: "Your users take credit cards every month, somewhere else. You earn nothing from it. Offering cards yourself means issuer agreements, an application journey and a support team.",
  },
  {
    label: "The proposal",
    body: "Embed CashKaro Connect on one screen. Users see cards that fit their profile. CashKaro runs the issuer side and the support. You earn a share of every approved card.",
  },
  {
    label: "Effort on your side",
    body: "One snippet and one placement decision for the widget, or no engineering at all for the hosted link. Your legal team reviews one agreement with us.",
  },
  {
    label: "Return",
    body: "Estimated from your own traffic using the calculator, with every assumption visible. Measured as revenue per thousand users, by placement.",
  },
  {
    label: "Risk, and how it is handled",
    body: "Rejections: users see cards they have a fair chance of getting. Support: handled by our team. Data: users enter details and consent in our journey. Issuers make every credit decision.",
  },
] as const;

const pilot = [
  { k: "Scope", v: "Credit cards, one placement" },
  { k: "Length", v: "60 days" },
  { k: "You provide", v: "A screen, a snippet, a point of contact" },
  { k: "We provide", v: "Catalogue, matching, journey, support, dashboard" },
  { k: "Decision at day 60", v: "Expand, adjust placement, or stop" },
] as const;

export default function PitchPage() {
  return (
    <Container className="max-w-4xl py-14 lg:py-20">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Eyebrow>One-page brief</Eyebrow>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            A new revenue line, without a bank team
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            For founders, business heads and product leaders deciding whether to add credit cards to their product.
          </p>
        </div>
        <PrintButton />
      </div>

      <dl className="mt-10 divide-y divide-line rounded-2xl border border-line bg-white">
        {blocks.map((b) => (
          <div key={b.label} className="grid gap-2 p-6 sm:grid-cols-[200px_1fr] sm:gap-6">
            <dt className="font-mono text-xs font-medium uppercase tracking-widest text-brand">{b.label}</dt>
            <dd className="text-base leading-relaxed text-ink">{b.body}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-8 rounded-2xl bg-brand p-7 text-white">
        <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-brand-100">The ask: a 60-day pilot</h2>
        <table className="mt-4 w-full text-left text-base">
          <tbody className="divide-y divide-white/20">
            {pilot.map((p) => (
              <tr key={p.k}>
                <th scope="row" className="w-48 py-3 pr-4 align-top font-medium text-brand-100">
                  {p.k}
                </th>
                <td className="py-3 font-semibold">{p.v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-surface p-7">
        <h2 className="text-xl font-bold text-ink">Who is behind it</h2>
        <p className="mt-2 text-base leading-relaxed text-muted">
          CashKaro Connect is built by the team behind CashKaro and Great.cards, whose catalogue covers 150+ credit
          cards across 20 banks.
        </p>
      </section>

      <div className="no-print mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/get-access?intent=talk">Talk to us</ButtonLink>
        <ButtonLink href="/calculator" variant="secondary">
          Run the numbers
        </ButtonLink>
        <ButtonLink href="/demo" variant="secondary">
          See the demo
        </ButtonLink>
      </div>
    </Container>
  );
}
