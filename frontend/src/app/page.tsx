import Link from "next/link";
import { Calculator } from "@/components/calculator";
import { Faq } from "@/components/faq";
import { ButtonLink, CodeBlock, Container, Eyebrow, SectionHeading, Tag } from "@/components/ui";
import { issuers, stats } from "@/lib/site";

const paths = [
  {
    n: "01",
    label: "Explore",
    title: "Try the live demo",
    body: "Click through the journey your users would see, and the events you would receive.",
    tag: "No sign-up",
    href: "/demo",
  },
  {
    n: "02",
    label: "Test",
    title: "Open a sandbox",
    body: "Run the full loop with test data: offer, match, application, approval, payout.",
    tag: "Any work email",
    href: "/get-access",
  },
  {
    n: "03",
    label: "Launch",
    title: "Go live with your users",
    body: "Agree commercials, pick a placement and start a measured 60-day pilot.",
    tag: "Partnership",
    href: "/get-access?intent=talk",
  },
] as const;

const platform = [
  {
    title: "A revenue line without a bank team",
    body: "Issuer relationships, the application journey and payouts are ours to run. Your team makes one integration and one placement decision.",
  },
  {
    title: "Matched, not just listed",
    body: "Users see the cards that fit their profile, using the engine behind Great.cards. Fewer dead ends for them, fewer complaints for you.",
  },
  {
    title: "Your product, your brand",
    body: "The journey carries your colours and sits where you choose: after a salary credit, on a rewards page, or behind a single link.",
  },
  {
    title: "Numbers you can take to your board",
    body: "Every tap, application and approval is visible by placement, so you know what the feature earns per thousand users.",
  },
] as const;

const steps = [
  { title: "Try the demo", badge: "No sign-up", body: "See the user journey and the partner events in two minutes." },
  { title: "Open a sandbox", badge: "Work email", body: "Run a test application end to end and watch the payout event arrive." },
  { title: "Choose placement and brand", body: "Decide where the offer appears and how it looks. We share what converts for products like yours." },
  { title: "Agree terms", body: "One agreement with us covers commercials, data and support. We handle issuer approval of your platform." },
  { title: "Go live and measure", body: "Start on one screen. Review revenue per thousand users at 60 days and decide what comes next." },
] as const;

const benefits = [
  { title: "A current card catalogue", body: "150+ cards across 20 banks, with fees and benefits kept up to date by the Great.cards team." },
  { title: "The matching engine", body: "Recommendation and eligibility logic you do not have to build or tune." },
  { title: "A hosted application journey", body: "Consent, details and hand-off to the issuer, with status sent back to you." },
  { title: "A partner dashboard", body: "Performance by placement, application status by reference, and payout statements." },
  { title: "Support that is not yours to staff", body: "Application questions from your users come to our team, not your help desk." },
  { title: "A named contact during pilot", body: "One person on our side who owns your launch and your first 60 days." },
] as const;

const audiences = [
  "Payroll and HR platforms",
  "Employee benefits",
  "Tax filing",
  "Expense and invoicing",
  "Housing and community apps",
  "Travel",
] as const;

const snippet = `<script
  src="https://connect.cashkaro.com/widget.js"
  data-partner="YOUR_PARTNER_ID"
  data-placement="post-salary-credit"
  async
></script>`;

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-gradient-to-b from-brand-50 to-white">
        <Container className="grid items-center gap-12 py-16 lg:grid-cols-[1.15fr_1fr] lg:py-24">
          <div>
            <Tag tone="brand">Early access · Credit cards</Tag>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              Your users already want a credit card.
              <span className="block text-brand">Earn when they get one.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              CashKaro Connect puts a card marketplace inside your product. We bring the banks, the application journey
              and the support. You add one snippet.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/get-access?intent=talk">Talk to us</ButtonLink>
              <ButtonLink href="/calculator" variant="secondary">
                Estimate your revenue
              </ButtonLink>
            </div>
            <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted">
              Sandbox opens with any work email. No contract needed.
            </p>
          </div>
          <div className="min-w-0">
            <CodeBlock title="your-app.html" code={snippet} />
            <p className="mt-3 text-sm text-muted">
              Preview of the embedded widget integration. Prefer zero engineering? Use the hosted link.
            </p>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section aria-label="Key figures" className="border-b border-line">
        <Container className="grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((s) => (
            <div key={s.label} className="py-8 sm:px-8 sm:first:pl-0">
              <p className="text-5xl font-extrabold tracking-tight text-ink">{s.value}</p>
              <p className="mt-2 font-mono text-xs font-medium uppercase tracking-widest text-brand">{s.label}</p>
              <p className="mt-1 text-sm text-muted">{s.caption}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* Paths */}
      <section className="py-16">
        <Container className="grid gap-5 md:grid-cols-3">
          {paths.map((p) => (
            <Link
              key={p.n}
              href={p.href}
              className="group flex flex-col rounded-2xl border border-line bg-white p-6 transition-colors hover:border-brand"
            >
              <Eyebrow index={p.n}>{p.label}</Eyebrow>
              <h2 className="mt-3 text-xl font-bold text-ink group-hover:text-brand">{p.title}</h2>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{p.body}</p>
              <div className="mt-5">
                <Tag>{p.tag}</Tag>
              </div>
            </Link>
          ))}
        </Container>
      </section>

      {/* Platform */}
      <section id="platform" className="scroll-mt-20 border-t border-line bg-surface py-20">
        <Container>
          <SectionHeading
            index="01"
            label="Platform"
            title="What is CashKaro Connect?"
            intro="A way for products with an engaged user base to offer credit cards, and earn from every approval, without becoming a financial services company."
          />
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
            {platform.map((f, i) => (
              <div key={f.title} className="bg-white p-7">
                <p className="font-mono text-sm font-semibold text-brand">0{i + 1}</p>
                <h3 className="mt-2 text-xl font-bold text-ink">{f.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted">{f.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-line bg-white p-7">
            <h3 className="font-mono text-xs font-medium uppercase tracking-widest text-muted">Cards from issuers including</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {issuers.map((name) => (
                <li key={name} className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-medium text-ink">
                  {name}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">
              Catalogue coverage on Great.cards. Which issuers are available on your platform is confirmed during
              onboarding.
            </p>
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-20 py-20">
        <Container>
          <SectionHeading
            index="02"
            label="Path to live"
            title="How it works"
            intro="Two steps you can take today without talking to anyone. Three more to be live with your users."
          />
          <ol className="mt-10 grid gap-5 md:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s.title} className="flex flex-col rounded-2xl border border-line bg-white p-5">
                <p className="text-3xl font-extrabold text-brand">{i + 1}</p>
                <h3 className="mt-3 text-lg font-bold leading-snug text-ink">{s.title}</h3>
                {"badge" in s ? (
                  <div className="mt-2">
                    <Tag tone="ok">{s.badge}</Tag>
                  </div>
                ) : null}
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* What you get */}
      <section id="what-you-get" className="scroll-mt-20 border-t border-line bg-surface py-20">
        <Container>
          <SectionHeading index="03" label="Partnership" title="What you get" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <div key={b.title} className="rounded-2xl border border-line bg-white p-6">
                <p className="font-mono text-sm font-semibold text-brand">0{i + 1}</p>
                <h3 className="mt-2 text-lg font-bold text-ink">{b.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{b.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 rounded-2xl border border-line bg-white p-7 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h3 className="text-xl font-bold text-ink">Where it fits best</h3>
              <p className="mt-2 text-base leading-relaxed text-muted">
                Products with salaried or income-verified users, between 1 lakh and 50 lakh monthly actives, and no card
                or lending partner today.
              </p>
            </div>
            <ul className="flex flex-wrap content-start gap-2">
              {audiences.map((a) => (
                <li key={a} className="rounded-full border border-brand-100 bg-brand-50 px-3.5 py-1.5 text-sm font-medium text-brand">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Calculator */}
      <section id="calculator" className="scroll-mt-20 py-20">
        <Container>
          <SectionHeading
            index="04"
            label="The numbers"
            title="What could this earn in your product?"
            intro="Three inputs and a plain answer. Change any assumption."
          />
          <div className="mt-10">
            <Calculator compact />
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-t border-line bg-surface py-20">
        <Container>
          <SectionHeading index="05" label="Details" title="Questions leadership teams ask" />
          <div className="mt-10">
            <Faq />
          </div>
        </Container>
      </section>

      {/* Closing CTA */}
      <section className="bg-brand py-20 text-white">
        <Container className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-brand-100">Build together</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">What are your users worth?</h2>
            <p className="mt-4 text-lg leading-relaxed text-brand-100">
              Bring your monthly user number. We will bring an estimate, a placement suggestion and a 60-day pilot plan.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/get-access?intent=talk" variant="inverse">
              Talk to us
            </ButtonLink>
            <Link
              href="/get-access"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/40 px-5 font-semibold text-white hover:bg-white/10"
            >
              Open a sandbox
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
