import Link from "next/link";
import { Calculator } from "@/components/calculator";
import { Faq } from "@/components/faq";
import { HeroVisual } from "@/components/hero-visual";
import { Arrow, ButtonLink, CodeBlock, Container, Eyebrow, SectionHeading, Tag } from "@/components/ui";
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
    body: "Run the full loop: live card matching, test applications, simulated approvals and events.",
    tag: "Any work email",
    href: "/sandbox",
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
      <section className="stage">
        <Container className="grid items-center gap-10 pb-10 pt-16 lg:grid-cols-[1.1fr_1fr] lg:pt-24">
          <div>
            <div className="animate-rise">
              <Tag tone="dark">
                <span className="h-1.5 w-1.5 rounded-full bg-amber shadow-[0_0_10px_#ffb224]" />
                Early access · Credit cards
              </Tag>
            </div>
            <h1 className="animate-rise mt-6 font-display text-5xl font-extrabold leading-[0.98] tracking-tight [animation-delay:80ms] sm:text-7xl">
              Your users already want a credit card.
              <span className="text-shine block pb-2">Earn when they get one.</span>
            </h1>
            <p className="animate-rise mt-6 max-w-xl text-lg leading-relaxed text-white/75 [animation-delay:160ms] sm:text-xl">
              CashKaro Connect puts a card marketplace inside your product. We bring the banks, the application journey
              and the support. You add one snippet.
            </p>
            <div className="animate-rise mt-9 flex flex-wrap gap-3 [animation-delay:240ms]">
              <ButtonLink href="/get-access?intent=talk">
                Talk to us <Arrow />
              </ButtonLink>
              <ButtonLink href="/calculator" variant="ghost">
                Estimate your revenue
              </ButtonLink>
            </div>
            <p className="animate-rise mt-5 font-mono text-xs uppercase tracking-[0.18em] text-white/50 [animation-delay:320ms]">
              Sandbox opens with any work email. No contract needed.
            </p>
          </div>
          <div className="animate-rise min-w-0 [animation-delay:200ms]">
            <HeroVisual />
          </div>
        </Container>

        {/* Stats */}
        <Container className="pb-12">
          <dl className="glass grid divide-y divide-white/10 rounded-3xl sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {stats.map((s) => (
              <div key={s.label} className="px-7 py-7">
                <dd className="font-display text-6xl font-extrabold tracking-tight text-white">{s.value}</dd>
                <dt className="mt-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-sky">{s.label}</dt>
                <p className="mt-1 text-sm text-white/60">{s.caption}</p>
              </div>
            ))}
          </dl>
        </Container>

        {/* Issuer marquee */}
        <div className="border-t border-white/10 py-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <p className="sr-only">Cards from issuers including {issuers.join(", ")}.</p>
          <div aria-hidden="true" className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-lg font-semibold text-white/55">
            {[...issuers, ...issuers].map((name, i) => (
              <span key={`${name}-${i}`} className="flex items-center gap-10">
                {name}
                <span className="h-1 w-1 rounded-full bg-white/30" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Paths */}
      <section className="paper py-20">
        <Container className="grid gap-5 md:grid-cols-3">
          {paths.map((p) => (
            <Link
              key={p.n}
              href={p.href}
              className="lift group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-white p-7 hover:border-brand"
            >
              <span aria-hidden="true" className="absolute -right-3 -top-6 font-display text-[120px] font-extrabold leading-none text-brand-50 transition-colors group-hover:text-brand-100">
                {p.n}
              </span>
              <div className="relative">
                <Eyebrow index={p.n}>{p.label}</Eyebrow>
                <h2 className="mt-4 font-display text-2xl font-bold text-ink">{p.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
              </div>
              <div className="relative mt-6 flex items-center justify-between">
                <Tag>{p.tag}</Tag>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <Arrow />
                </span>
              </div>
            </Link>
          ))}
        </Container>
      </section>

      {/* Platform */}
      <section id="platform" className="scroll-mt-20 bg-white py-24">
        <Container>
          <SectionHeading
            index="01"
            label="Platform"
            title="What is CashKaro Connect?"
            intro="A way for products with an engaged user base to offer credit cards, and earn from every approval, without becoming a financial services company."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            <div className="stage rounded-3xl p-8 lg:col-span-2">
              <p className="font-mono text-sm font-semibold text-amber">01</p>
              <h3 className="mt-2 font-display text-3xl font-bold">{platform[0].title}</h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-white/70">{platform[0].body}</p>
              <div className="mt-7 max-w-xl">
                <CodeBlock title="your-app.html" code={snippet} />
              </div>
              <p className="mt-3 text-sm text-white/50">Preview of the embedded widget integration. Prefer zero engineering? Use the hosted link.</p>
            </div>
            <div className="lift rounded-3xl border border-line bg-white p-8">
              <p className="font-mono text-sm font-semibold text-brand">02</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink">{platform[1].title}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted">{platform[1].body}</p>
              <ul aria-hidden="true" className="mt-7 space-y-2.5">
                {["Strong match", "Good match", "Hidden: unlikely"].map((l, i) => (
                  <li key={l} className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-semibold ${i === 2 ? "border-dashed border-line text-muted" : "border-brand-100 bg-brand-50 text-ink"}`}>
                    <span className="flex items-center gap-3">
                      <span className={`h-6 w-9 rounded-md ${i === 2 ? "bg-line" : "bg-gradient-to-br from-electric to-brand"}`} />
                      Card {String.fromCharCode(65 + i)}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider">{l}</span>
                  </li>
                ))}
              </ul>
            </div>
            {platform.slice(2).map((f, i) => (
              <div key={f.title} className={`lift rounded-3xl border border-line p-8 ${i === 1 ? "bg-brand-50 lg:col-span-2" : "bg-white"}`}>
                <p className="font-mono text-sm font-semibold text-brand">0{i + 3}</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-ink">{f.title}</h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">{f.body}</p>
                {i === 1 ? (
                  <ol aria-hidden="true" className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider text-brand">
                    {["Taps", "Applications", "Approvals", "Earnings"].map((s, n) => (
                      <li key={s} className="flex items-center gap-2">
                        {n > 0 ? <span className="text-brand/40">→</span> : null}
                        <span className="rounded-full border border-brand-100 bg-white px-3 py-1.5">{s}</span>
                      </li>
                    ))}
                  </ol>
                ) : null}
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">
            Issuers named on this page are catalogue coverage on Great.cards. Which issuers are available on your platform is
            confirmed during onboarding.
          </p>
        </Container>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="stage scroll-mt-20 py-24">
        <Container>
          <SectionHeading
            dark
            index="02"
            label="Path to live"
            title="How it works"
            intro="Two steps you can take today without talking to anyone. Three more to be live with your users."
          />
          <ol className="relative mt-14 grid gap-6 md:grid-cols-5">
            <span aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-electric via-white/30 to-transparent md:block" />
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className={`relative flex h-12 w-12 items-center justify-center rounded-full font-display text-lg font-bold ${i < 2 ? "bg-gradient-to-b from-[#3462ff] to-brand text-white shadow-[0_0_30px_rgba(77,123,255,0.7)]" : "border border-white/25 bg-night-800 text-white"}`}>
                  {i + 1}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold leading-snug">{s.title}</h3>
                {"badge" in s ? (
                  <div className="mt-2">
                    <Tag tone="dark">{s.badge}</Tag>
                  </div>
                ) : null}
                <p className="mt-3 text-[15px] leading-relaxed text-white/65">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* What you get */}
      <section id="what-you-get" className="paper scroll-mt-20 py-24">
        <Container>
          <SectionHeading index="03" label="Partnership" title="What you get" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <div key={b.title} className="lift rounded-3xl border border-line bg-white p-7">
                <p className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-50 font-mono text-sm font-semibold text-brand">0{i + 1}</p>
                <h3 className="mt-5 font-display text-xl font-bold text-ink">{b.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{b.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 rounded-3xl bg-gradient-to-br from-brand to-[#071a66] p-8 text-white lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h3 className="font-display text-2xl font-bold">Where it fits best</h3>
              <p className="mt-2 text-base leading-relaxed text-white/75">
                Products with salaried or income-verified users, between 1 lakh and 50 lakh monthly actives, and no card
                or lending partner today.
              </p>
            </div>
            <ul className="flex flex-wrap content-start gap-2">
              {audiences.map((a) => (
                <li key={a} className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Calculator */}
      <section id="calculator" className="scroll-mt-20 bg-white py-24">
        <Container>
          <SectionHeading
            index="04"
            label="The numbers"
            title="What could this earn in your product?"
            intro="Three inputs and a plain answer. Change any assumption."
          />
          <div className="mt-12">
            <Calculator compact />
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="paper scroll-mt-20 py-24">
        <Container>
          <SectionHeading index="05" label="Details" title="Questions leadership teams ask" />
          <div className="mt-12">
            <Faq />
          </div>
        </Container>
      </section>

      {/* Closing CTA */}
      <section className="stage py-24">
        <Container className="text-center">
          <Eyebrow dark>Build together</Eyebrow>
          <h2 className="text-shine mx-auto mt-5 max-w-4xl pb-2 font-display text-5xl font-extrabold leading-[1] tracking-tight sm:text-7xl">
            What are your users worth?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            Bring your monthly user number. We will bring an estimate, a placement suggestion and a 60-day pilot plan.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/get-access?intent=talk">
              Talk to us <Arrow />
            </ButtonLink>
            <ButtonLink href="/sandbox" variant="ghost">
              Open a sandbox
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
