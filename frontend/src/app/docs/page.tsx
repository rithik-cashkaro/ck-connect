import type { Metadata } from "next";
import { ButtonLink, CodeBlock, Container, Eyebrow, Tag } from "@/components/ui";

export const metadata: Metadata = {
  title: "Docs preview",
  description: "How the hosted link, embedded widget and API integrations work. Preview: subject to change before launch.",
};

const hosted = `https://connect.cashkaro.com/p/YOUR_PARTNER_ID`;

const widget = `<script
  src="https://connect.cashkaro.com/widget.js"
  data-partner="YOUR_PARTNER_ID"
  data-placement="post-salary-credit"
  async
></script>`;

const api = `POST /v1/match                 # cards that fit a user's profile
POST /v1/applications          # start an application
GET  /v1/applications/{id}     # current status
GET  /v1/reports/placements    # performance by placement`;

const webhook = `{
  "event": "application.approved",
  "application_id": "APP-...",
  "placement": "post-salary-credit",
  "occurred_at": "2026-12-03T09:30:00Z"
}`;

const events = [
  { name: "offer.clicked", when: "A user taps the offer in your product" },
  { name: "match.completed", when: "The user sees matched cards" },
  { name: "application.started", when: "The user begins an application" },
  { name: "application.verified", when: "The issuer completes verification" },
  { name: "application.approved", when: "The issuer approves the card" },
  { name: "application.declined", when: "The issuer declines the application" },
  { name: "payout.recorded", when: "Your earning for an approval is recorded" },
  { name: "card.dispatched", when: "The issuer dispatches the card" },
] as const;

const levels = [
  {
    n: "01",
    title: "Hosted link",
    effort: "No engineering",
    body: "A page in your colours at a URL we give you. Put it behind a banner, a menu item or a message.",
    code: hosted,
    file: "link",
  },
  {
    n: "02",
    title: "Embedded widget",
    effort: "One snippet",
    body: "The offer renders inside your screen, at the placement you name. The journey opens in a sheet over your product.",
    code: widget,
    file: "your-app.html",
  },
  {
    n: "03",
    title: "API",
    effort: "Your own screens",
    body: "Build the experience yourself on top of matching, application and reporting endpoints.",
    code: api,
    file: "endpoints",
  },
] as const;

export default function DocsPage() {
  return (
    <Container className="max-w-4xl py-14 lg:py-20">
      <div className="flex flex-wrap items-center gap-3">
        <Eyebrow>Docs</Eyebrow>
        <Tag tone="brand">Preview</Tag>
      </div>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">Three ways to integrate</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        This page describes the planned integration surface. Names and fields may change before general availability.
        Your sandbox carries the current reference.
      </p>

      <div className="mt-10 space-y-8">
        {levels.map((l) => (
          <section key={l.n} className="rounded-2xl border border-line bg-white p-6 sm:p-7">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono text-sm font-semibold text-brand">{l.n}</p>
              <h2 className="text-2xl font-bold text-ink">{l.title}</h2>
              <Tag tone="ok">{l.effort}</Tag>
            </div>
            <p className="mt-3 text-base leading-relaxed text-muted">{l.body}</p>
            <div className="mt-5">
              <CodeBlock title={l.file} code={l.code} />
            </div>
          </section>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-ink">Events</h2>
        <p className="mt-2 text-base leading-relaxed text-muted">
          Sent to your webhook as they happen. Events carry an application reference, never a user&apos;s name, phone
          number or income.
        </p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[520px] text-left text-[15px]">
            <thead className="bg-surface font-mono text-xs uppercase tracking-wider text-muted">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">
                  Event
                </th>
                <th scope="col" className="px-5 py-3 font-medium">
                  When it fires
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {events.map((e) => (
                <tr key={e.name}>
                  <td className="px-5 py-3 font-mono text-sm font-semibold text-ink">{e.name}</td>
                  <td className="px-5 py-3 text-muted">{e.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-5">
          <CodeBlock title="webhook payload" code={webhook} />
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-3 border-t border-line pt-8">
        <ButtonLink href="/get-access">Open a sandbox</ButtonLink>
        <ButtonLink href="/demo" variant="secondary">
          See the demo
        </ButtonLink>
      </div>
    </Container>
  );
}
