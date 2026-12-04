"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { apiMode, journeyApi, type ApplicationStatus, type JourneyConfig, type MatchedCard } from "@/lib/api";

type Step = "offer" | "form" | "cards" | "status";
const stages = ["Submitted", "Bank verification", "Approved", "Card dispatched"] as const;

/** Hosted sandbox journey: real card matching, test applications, events sent to the partner's console. */
export function HostedJourney() {
  const key = useSearchParams().get("partner") ?? "";
  const [config, setConfig] = useState<JourneyConfig | null>(null);
  const [fatal, setFatal] = useState("");
  const [step, setStep] = useState<Step>("offer");
  const [employment, setEmployment] = useState<"salaried" | "self_employed">("salaried");
  const [income, setIncome] = useState(60000);
  const [pin, setPin] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [cards, setCards] = useState<MatchedCard[]>([]);
  const [eligible, setEligible] = useState(0);
  const [app, setApp] = useState<ApplicationStatus | null>(null);
  const ids = { emp: useId(), inc: useId(), pin: useId(), consent: useId() };

  useEffect(() => {
    if (apiMode === "mock" || !key) return;
    let active = true;
    void journeyApi.config(key).then((res) => {
      if (!active) return;
      if (res.ok) setConfig(res.data);
      else setFatal(res.error);
    });
    return () => {
      active = false;
    };
  }, [key]);

  // While the status screen is open, poll so the partner's simulated bank decisions show up.
  const reference = app?.reference;
  const finished = app ? app.declined || app.stage >= 4 : true;
  useEffect(() => {
    if (step !== "status" || !reference || finished) return;
    const timer = setInterval(async () => {
      const res = await journeyApi.status(key, reference);
      if (res.ok) setApp(res.data);
    }, 4000);
    return () => clearInterval(timer);
  }, [step, reference, finished, key]);

  if (apiMode === "mock") return <Notice title="Not connected" body="This build has no backend configured." />;
  if (!key) return <Notice title="Missing partner key" body="Open this page from the hosted link in your sandbox console." />;
  if (fatal) return <Notice title="This link is not valid" body={fatal} />;
  if (!config) return <div className="mx-auto h-[640px] w-full max-w-[380px] animate-pulse rounded-[28px] bg-surface" aria-busy="true" />;

  const brand = { backgroundColor: config.brandColor };
  const field = "mt-1 min-h-12 w-full rounded-xl border border-line bg-white px-3 text-base font-medium text-ink";
  const cta = "min-h-12 w-full rounded-xl font-semibold text-white disabled:opacity-60";

  const submit = async () => {
    if (!/^\d{6}$/.test(pin)) return setError("Enter a 6-digit PIN code.");
    if (!consent) return setError("Tick the consent box to continue.");
    setError("");
    setBusy(true);
    const res = await journeyApi.match(key, { pincode: pin, monthlyIncome: income, employment });
    setBusy(false);
    if (!res.ok) return setError(res.error);
    setCards(res.data.cards);
    setEligible(res.data.eligibleCount);
    setStep("cards");
  };

  const apply = async (card: MatchedCard) => {
    setError("");
    setBusy(true);
    const res = await journeyApi.apply(key, card);
    setBusy(false);
    if (!res.ok) return setError(res.error);
    setApp(res.data);
    setStep("status");
  };

  return (
    <div className="mx-auto w-full max-w-[380px]">
      <p className="mb-3 text-center font-mono text-[11px] uppercase tracking-widest text-muted">
        Sandbox journey · {config.company} · test data
      </p>
      <div className="flex min-h-[640px] flex-col gap-3 rounded-[28px] border border-ink/15 bg-white p-5 shadow-xl shadow-brand/10">
        {step === "offer" ? (
          <>
            <p className="text-lg font-bold text-ink">{config.company}</p>
            <div className="rounded-2xl bg-surface p-4">
              <p className="text-sm text-muted">Placement</p>
              <p className="font-mono text-sm font-semibold text-ink">{config.placement}</p>
            </div>
            <div className="rounded-2xl border border-line p-4">
              <p className="text-lg font-bold leading-snug text-ink">Credit cards that match your profile</p>
              <p className="mt-1 text-sm text-muted">Check in under a minute.</p>
              <button
                type="button"
                style={brand}
                className={`${cta} mt-3`}
                onClick={() => {
                  void journeyApi.offerClicked(key);
                  setStep("form");
                }}
              >
                Check eligibility
              </button>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-muted">Powered by CashKaro Connect</p>
            </div>
            <div className="flex-1 rounded-2xl bg-surface" aria-hidden="true" />
          </>
        ) : null}

        {step === "form" ? (
          <form
            className="flex flex-1 flex-col gap-3"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              void submit();
            }}
          >
            <p className="text-lg font-bold text-ink">Find your cards</p>
            <div>
              <label htmlFor={ids.emp} className="text-sm font-medium text-ink">Employment</label>
              <select id={ids.emp} value={employment} onChange={(e) => setEmployment(e.target.value as "salaried" | "self_employed")} className={field}>
                <option value="salaried">Salaried</option>
                <option value="self_employed">Self-employed</option>
              </select>
            </div>
            <div>
              <label htmlFor={ids.inc} className="text-sm font-medium text-ink">Monthly income (₹)</label>
              <input id={ids.inc} type="number" inputMode="numeric" min={0} step={5000} value={income} onChange={(e) => setIncome(Math.max(0, Number(e.target.value) || 0))} className={field} />
            </div>
            <div>
              <label htmlFor={ids.pin} className="text-sm font-medium text-ink">PIN code</label>
              <input id={ids.pin} type="text" inputMode="numeric" autoComplete="postal-code" maxLength={6} placeholder="6 digits" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))} className={field} />
            </div>
            <div className="flex items-start gap-3">
              <input id={ids.consent} type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-brand" />
              <label htmlFor={ids.consent} className="text-sm leading-snug text-muted">
                I agree to share these details with CashKaro and its bank partners to check card offers. (Sandbox wording.)
              </label>
            </div>
            {error ? <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-800">{error}</p> : null}
            <button type="submit" disabled={busy} style={brand} className={`${cta} mt-auto`}>
              {busy ? "Checking…" : "Show my cards"}
            </button>
          </form>
        ) : null}

        {step === "cards" ? (
          <>
            <p className="text-lg font-bold text-ink">
              {cards.length} {cards.length === 1 ? "match" : "matches"}
            </p>
            {cards.length === 0 ? <p className="text-muted">No cards matched this profile. Try a different income or PIN code.</p> : null}
            {cards.map((c) => (
              <div key={c.alias} className="rounded-2xl border border-line p-4">
                <p className="font-bold leading-snug text-ink">{c.name}</p>
                <p className="mt-1 text-sm text-muted">Joining {c.joiningFee} · Annual {c.annualFee}</p>
                {c.benefits[0] ? <p className="mt-1 text-sm text-muted">{c.benefits[0]}</p> : null}
                <button type="button" disabled={busy} style={brand} className={`${cta} mt-3 min-h-11`} onClick={() => void apply(c)}>
                  Apply
                </button>
              </div>
            ))}
            {error ? <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-800">{error}</p> : null}
            <p className="mt-auto text-sm text-muted">Top {cards.length} of {eligible} eligible cards, from the Great.cards engine.</p>
            <button type="button" className="min-h-11 rounded-xl border border-line font-semibold text-ink" onClick={() => setStep("form")}>
              Change details
            </button>
          </>
        ) : null}

        {step === "status" && app ? (
          <>
            <p className="text-lg font-bold text-ink">Application status</p>
            <div className="rounded-2xl bg-surface p-4">
              <p className="font-bold text-ink">{app.cardName}</p>
              <p className="mt-1 font-mono text-xs text-muted">Reference {app.reference} · test</p>
            </div>
            {app.declined ? (
              <p role="status" className="rounded-2xl bg-ink p-4 font-semibold text-white">The bank declined this application.</p>
            ) : (
              <ol aria-live="polite" className="overflow-hidden rounded-2xl border border-line">
                {stages.map((s, i) => {
                  const done = i < app.stage;
                  return (
                    <li key={s} className={`flex items-center justify-between border-b border-line px-4 py-3 last:border-b-0 ${done ? "bg-ok-50" : "bg-white"}`}>
                      <span className="font-semibold text-ink">{s}</span>
                      <span className={`font-mono text-[11px] uppercase tracking-wider ${done ? "text-ok" : "text-muted"}`}>
                        {done ? "Done" : i === app.stage ? "Next" : "Later"}
                      </span>
                    </li>
                  );
                })}
              </ol>
            )}
            <p className="text-sm text-muted">
              This is a test application. Its status changes when the partner simulates the bank in their sandbox console.
            </p>
            <button type="button" className="mt-auto min-h-12 rounded-xl border border-line font-semibold text-ink" onClick={() => { setApp(null); setStep("offer"); }}>
              Start again
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}

function Notice({ title, body }: { title: string; body: string }) {
  return (
    <div className="mx-auto max-w-md rounded-3xl border border-line bg-white p-7 text-center">
      <h2 className="font-display text-2xl font-bold text-ink">{title}</h2>
      <p className="mt-2 text-muted">{body}</p>
    </div>
  );
}
