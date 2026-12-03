"use client";

import { useId, useState } from "react";
import { applicationStages, demoMatch, type Employment } from "@/lib/demo";

type Step = "offer" | "form" | "cards" | "status";

const stepList: { id: Step; label: string; owner: string }[] = [
  { id: "offer", label: "Offer in your app", owner: "Your screen" },
  { id: "form", label: "Quick match", owner: "Connect, hosted" },
  { id: "cards", label: "Matched cards", owner: "Connect, hosted" },
  { id: "status", label: "Application status", owner: "Connect, hosted" },
];

const DEMO_SHARE = 800;

export function WidgetDemo() {
  const [step, setStep] = useState<Step>("offer");
  const [employment, setEmployment] = useState<Employment>("salaried");
  const [income, setIncome] = useState(60000);
  const [pin, setPin] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [card, setCard] = useState<string | null>(null);
  const [stage, setStage] = useState(0);
  const [events, setEvents] = useState<string[]>([]);
  const ids = { emp: useId(), inc: useId(), pin: useId(), consent: useId() };

  const log = (e: string) => setEvents((prev) => [...prev, e]);
  const match = demoMatch(employment, income);
  const approved = card !== null && stage >= 2;

  const reset = () => {
    setStep("offer");
    setPin("");
    setConsent(false);
    setError("");
    setCard(null);
    setStage(0);
    setEvents([]);
  };

  const submitForm = () => {
    if (!/^\d{6}$/.test(pin)) return setError("Enter a 6-digit PIN code.");
    if (!consent) return setError("Tick the consent box to continue.");
    setError("");
    log(`match.completed (${match.cards.length} cards)`);
    setStep("cards");
  };

  const canOpen = (s: Step) =>
    s === "offer" || s === "form" || (s === "cards" && consent && /^\d{6}$/.test(pin)) || (s === "status" && card !== null);

  const field = "mt-1 min-h-12 w-full rounded-lg border border-line bg-white px-3 text-base font-medium text-ink";

  return (
    <div className="grid gap-8 lg:grid-cols-[220px_360px_1fr]">
      <nav aria-label="Demo screens" className="flex flex-col gap-2">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-muted">Screens</p>
        {stepList.map((s, i) => {
          const active = step === s.id;
          return (
            <button
              key={s.id}
              type="button"
              disabled={!canOpen(s.id)}
              aria-current={active ? "step" : undefined}
              onClick={() => setStep(s.id)}
              className={`min-h-14 rounded-lg border px-3.5 py-2 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                active ? "border-brand bg-brand-50" : "border-line bg-white hover:border-brand"
              }`}
            >
              <span className="block text-[15px] font-semibold text-ink">
                {i + 1}. {s.label}
              </span>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-muted">{s.owner}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={reset}
          className="mt-2 min-h-11 rounded-lg border border-line bg-white px-3 text-sm font-semibold text-ink hover:border-brand hover:text-brand"
        >
          Restart
        </button>
      </nav>

      <div className="mx-auto w-full max-w-[360px]">
        <div className="flex min-h-[640px] flex-col gap-3 rounded-[28px] border border-ink/15 bg-white p-5 shadow-xl shadow-brand/10">
          {step === "offer" ? (
            <>
              <div className="flex items-center justify-between">
                <p className="text-lg font-bold text-ink">Your app</p>
                <span className="h-9 w-9 rounded-full bg-surface" aria-hidden="true" />
              </div>
              <div className="rounded-xl bg-surface p-4">
                <p className="text-sm text-muted">Example moment</p>
                <p className="text-base font-semibold text-ink">Salary credited this month</p>
              </div>
              <div className="rounded-xl border border-brand-100 bg-brand-50 p-4">
                <p className="text-lg font-bold leading-snug text-ink">Credit cards that match your profile</p>
                <p className="mt-1 text-sm text-muted">Check in under a minute.</p>
                <button
                  type="button"
                  onClick={() => {
                    log("offer.clicked");
                    setStep("form");
                  }}
                  className="mt-3 min-h-12 w-full rounded-lg bg-brand font-semibold text-white hover:bg-brand-600"
                >
                  Check eligibility
                </button>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-muted">Powered by CashKaro Connect</p>
              </div>
              <div className="flex-1 rounded-xl bg-surface" aria-hidden="true" />
            </>
          ) : null}

          {step === "form" ? (
            <form
              className="flex flex-1 flex-col gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                submitForm();
              }}
              noValidate
            >
              <div className="flex items-center justify-between">
                <p className="text-lg font-bold text-ink">Find your cards</p>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">Step 1 of 2</span>
              </div>
              <div>
                <label htmlFor={ids.emp} className="text-sm font-medium text-ink">
                  Employment
                </label>
                <select id={ids.emp} value={employment} onChange={(e) => setEmployment(e.target.value as Employment)} className={field}>
                  <option value="salaried">Salaried</option>
                  <option value="self-employed">Self-employed</option>
                  <option value="not-working">Student or not working</option>
                </select>
              </div>
              <div>
                <label htmlFor={ids.inc} className="text-sm font-medium text-ink">
                  Monthly income (₹)
                </label>
                <input id={ids.inc} type="number" inputMode="numeric" min={0} step={5000} value={income} onChange={(e) => setIncome(Math.max(0, Number(e.target.value) || 0))} className={field} />
              </div>
              <div>
                <label htmlFor={ids.pin} className="text-sm font-medium text-ink">
                  PIN code
                </label>
                <input
                  id={ids.pin}
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={6}
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  className={field}
                  placeholder="6 digits"
                />
              </div>
              <div className="flex items-start gap-3">
                <input id={ids.consent} type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-brand" />
                <label htmlFor={ids.consent} className="text-sm leading-snug text-muted">
                  I agree to share these details with CashKaro and its bank partners to check card offers. (Demo wording.)
                </label>
              </div>
              {error ? (
                <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-800">
                  {error}
                </p>
              ) : null}
              <button type="submit" className="mt-auto min-h-12 w-full rounded-lg bg-brand font-semibold text-white hover:bg-brand-600">
                Show my cards
              </button>
            </form>
          ) : null}

          {step === "cards" ? (
            <>
              <div className="flex items-center justify-between">
                <p className="text-lg font-bold text-ink">
                  {match.cards.length} {match.cards.length === 1 ? "match" : "matches"}
                </p>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">Step 2 of 2</span>
              </div>
              {match.cards.map((c, i) => (
                <div key={c.id} className={`rounded-xl border p-4 ${i === 0 ? "border-brand-100 bg-brand-50" : "border-line bg-white"}`}>
                  <p className="text-base font-bold leading-snug text-ink">{c.name}</p>
                  <p className="mt-1 text-sm text-muted">{c.fee}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setCard(c.name);
                      setStage(1);
                      log(`application.started (${c.name})`);
                      setStep("status");
                    }}
                    className="mt-3 min-h-11 w-full rounded-lg bg-ink font-semibold text-white hover:bg-black"
                  >
                    Apply
                  </button>
                </div>
              ))}
              <p className="mt-auto text-sm text-muted">{match.reason}</p>
            </>
          ) : null}

          {step === "status" && card ? (
            <>
              <p className="text-lg font-bold text-ink">Application status</p>
              <div className="rounded-xl bg-brand-50 p-4">
                <p className="font-bold text-ink">{card}</p>
                <p className="mt-1 font-mono text-xs text-muted">Reference APP-DEMO-001</p>
              </div>
              <ol className="overflow-hidden rounded-xl border border-line">
                {applicationStages.map((s, i) => {
                  const done = i < stage;
                  return (
                    <li key={s.label} className={`flex items-center justify-between border-b border-line px-4 py-3 last:border-b-0 ${done ? "bg-ok-50" : "bg-white"}`}>
                      <span className="font-semibold text-ink">{s.label}</span>
                      <span className={`font-mono text-[11px] uppercase tracking-wider ${done ? "text-ok" : "text-muted"}`}>
                        {done ? "Done" : i === stage ? "Next" : "Later"}
                      </span>
                    </li>
                  );
                })}
              </ol>
              <button
                type="button"
                disabled={stage >= applicationStages.length}
                onClick={() => {
                  const next = applicationStages[stage];
                  log(next.event === "application.approved" ? "application.approved + payout.recorded" : next.event);
                  setStage(stage + 1);
                }}
                className="min-h-11 rounded-lg border border-dashed border-ink/40 bg-white px-3 text-sm font-semibold text-ink hover:border-brand hover:text-brand disabled:opacity-50"
              >
                {stage < applicationStages.length ? `Demo control: simulate "${applicationStages[stage].label}"` : "Journey complete"}
              </button>
              <p className="text-sm text-muted">Bank steps such as video KYC happen on the bank&apos;s own page and vary by issuer.</p>
              <button type="button" onClick={() => setStep("offer")} className="mt-auto min-h-12 w-full rounded-lg border border-line bg-white font-semibold text-ink hover:border-brand hover:text-brand">
                Back to your app
              </button>
            </>
          ) : null}
        </div>
      </div>

      <aside className="flex flex-col gap-5">
        <section className="rounded-2xl bg-[#0f172a] p-5 text-slate-100">
          <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-slate-400">Events sent to you</h2>
          <ol aria-live="polite" className="mt-3 min-h-40 space-y-2 font-mono text-[13px]">
            {events.length === 0 ? <li className="text-slate-400">Nothing yet. Tap &quot;Check eligibility&quot;.</li> : null}
            {events.map((e, i) => (
              <li key={`${e}-${i}`} className="rounded-md border border-white/10 bg-white/5 px-3 py-2">
                {e}
              </li>
            ))}
          </ol>
        </section>
        <section className="rounded-2xl border border-line bg-white p-5">
          <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-muted">You earn so far</h2>
          <p className="mt-1 text-4xl font-extrabold tracking-tight text-ink">₹{approved ? DEMO_SHARE.toLocaleString("en-IN") : 0}</p>
          <p className="mt-2 text-sm text-muted">Paid only when the bank approves. ₹{DEMO_SHARE} per card is a demo figure.</p>
        </section>
        <section className="rounded-2xl border border-line bg-surface p-5">
          <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-muted">About this demo</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Card names and fees are from the Great.cards catalogue. The matching here is a simple income rule so you can
            see the flow. Nothing you type is sent or stored.
          </p>
        </section>
      </aside>
    </div>
  );
}
