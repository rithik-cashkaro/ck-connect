"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useMemo, useState } from "react";
import {
  apiMode,
  journeyApi,
  sandboxApi,
  validateWorkEmail,
  type MatchedCard,
  type Partner,
  type SandboxApplication,
  type SandboxEvent,
} from "@/lib/api";
import { appCategories, userBands } from "@/lib/site";

const input = "mt-1.5 min-h-12 w-full rounded-xl border border-line bg-white px-3.5 text-base text-ink";
const label = "text-[15px] font-medium text-ink";
const primaryBtn =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-b from-[#3462ff] to-brand px-6 font-semibold text-white shadow-[0_10px_30px_-8px_rgba(0,54,218,0.8)] disabled:opacity-60";
const ghostBtn =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink hover:border-brand hover:text-brand disabled:opacity-50";
const card = "rounded-3xl border border-line bg-white p-6 sm:p-7";
const eyebrow = "font-mono text-xs font-medium uppercase tracking-widest text-muted";

const stageLabels = ["Submitted", "Bank verification", "Approved", "Card dispatched"] as const;
const placements: { id: Partner["placement"]; label: string }[] = [
  { id: "post-salary-credit", label: "After salary or payment credit" },
  { id: "home-banner", label: "Home screen banner" },
  { id: "rewards-menu", label: "Profile or rewards menu" },
];

function ErrorNote({ message }: { message: string }) {
  return message ? (
    <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[15px] font-medium text-red-800">
      {message}
    </p>
  ) : null;
}

function CopyField({ label: text, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div>
      <p className={eyebrow}>{text}</p>
      <div className="mt-2 flex items-stretch gap-2">
        <pre className="min-w-0 flex-1 overflow-x-auto rounded-xl bg-night-800 px-4 py-3 font-mono text-[13px] leading-relaxed text-sky">
          {value}
        </pre>
        <button
          type="button"
          className={ghostBtn}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(value);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            } catch {
              setCopied(false);
            }
          }}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}

/* --------------------------------- Sign in --------------------------------- */

function SignIn() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  if (state === "sent") {
    return (
      <div role="status" className={`${card} mx-auto max-w-xl`}>
        <h2 className="font-display text-2xl font-bold text-ink">Check your inbox</h2>
        <p className="mt-3 text-base leading-relaxed text-muted">
          We sent a sign-in link to <strong className="text-ink">{email}</strong>. Open it on this device to enter your
          sandbox. The link works once and expires after an hour.
        </p>
        <button type="button" className={`${ghostBtn} mt-5`} onClick={() => setState("idle")}>
          Use a different email
        </button>
      </div>
    );
  }

  return (
    <form
      className={`${card} mx-auto max-w-xl`}
      onSubmit={async (e) => {
        e.preventDefault();
        const err = validateWorkEmail(email);
        if (err) return setError(err);
        setError("");
        setState("sending");
        const res = await sandboxApi.sendSignInLink(email, `${window.location.origin}/sandbox`);
        if (res.ok) setState("sent");
        else {
          setError(res.error);
          setState("idle");
        }
      }}
    >
      <h2 className="font-display text-2xl font-bold text-ink">Open your sandbox</h2>
      <p className="mt-2 text-base leading-relaxed text-muted">
        Enter your work email. We send a sign-in link, no password needed.
      </p>
      <div className="mt-5">
        <label htmlFor={`${id}-email`} className={label}>
          Work email
        </label>
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={input}
        />
      </div>
      <div className="mt-4">
        <ErrorNote message={error} />
      </div>
      <button type="submit" disabled={state === "sending"} className={`${primaryBtn} mt-5`}>
        {state === "sending" ? "Sending…" : "Email me a sign-in link"}
      </button>
      <p className="mt-4 text-sm text-muted">The sandbox uses test data only. No contract is needed.</p>
    </form>
  );
}

/* -------------------------------- Onboarding -------------------------------- */

function Onboarding({ onCreated }: { onCreated: (p: Partner) => void }) {
  const id = useId();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <form
      className={`${card} mx-auto max-w-2xl`}
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setBusy(true);
        setError("");
        const res = await sandboxApi.createPartner({
          company: String(f.get("company") ?? "").trim(),
          contact_name: String(f.get("contact_name") ?? "").trim(),
          role: String(f.get("role") ?? ""),
          app_category: String(f.get("app_category") ?? ""),
          monthly_users: String(f.get("monthly_users") ?? ""),
        });
        setBusy(false);
        if (res.ok) onCreated(res.data);
        else setError(res.error);
      }}
    >
      <h2 className="font-display text-2xl font-bold text-ink">Set up your sandbox</h2>
      <p className="mt-2 text-base text-muted">Four details and you are in.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-co`} className={label}>
            Company
          </label>
          <input id={`${id}-co`} name="company" required maxLength={160} autoComplete="organization" className={input} />
        </div>
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            Your name
          </label>
          <input id={`${id}-name`} name="contact_name" required maxLength={120} autoComplete="name" className={input} />
        </div>
        <div>
          <label htmlFor={`${id}-cat`} className={label}>
            Type of product
          </label>
          <select id={`${id}-cat`} name="app_category" required defaultValue="" className={input}>
            <option value="" disabled>
              Select
            </option>
            {appCategories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-users`} className={label}>
            Monthly active users
          </label>
          <select id={`${id}-users`} name="monthly_users" required defaultValue="" className={input}>
            <option value="" disabled>
              Select
            </option>
            {userBands.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>
      <input type="hidden" name="role" value="" />
      <div className="mt-5">
        <ErrorNote message={error} />
      </div>
      <button type="submit" disabled={busy} className={`${primaryBtn} mt-5`}>
        {busy ? "Creating…" : "Create sandbox"}
      </button>
    </form>
  );
}

/* ---------------------------------- Setup ---------------------------------- */

function SetupTab({ partner, onChange }: { partner: Partner; onChange: (p: Partner) => void }) {
  const [error, setError] = useState("");
  const colorId = useId();
  // This tab only renders after sign-in, so it is always in the browser.
  const origin = typeof window === "undefined" ? "" : window.location.origin;

  const save = async (patch: Partial<Pick<Partner, "integration_level" | "placement" | "brand_color">>) => {
    setError("");
    const res = await sandboxApi.updatePartner(partner.id, patch);
    if (res.ok) onChange(res.data);
    else setError(res.error);
  };

  const hostedLink = `${origin}/try?partner=${partner.partner_key}`;
  const snippet = `<script\n  src="${origin}/widget.js"\n  data-partner="${partner.partner_key}"\n  data-placement="${partner.placement}"\n  async\n></script>`;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className={card}>
        <h2 className="font-display text-xl font-bold text-ink">Your test credentials</h2>
        <div className="mt-5 space-y-5">
          <CopyField label="Sandbox partner key" value={partner.partner_key} />
          <CopyField label="Hosted test link (works now)" value={hostedLink} />
          <CopyField label="Widget snippet (preview)" value={snippet} />
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          The hosted link runs the real journey with live card matching and reports into this console. The widget script
          is not published yet; the snippet shows what your engineer will paste.
        </p>
        <Link href={`/try?partner=${partner.partner_key}`} target="_blank" className={`${primaryBtn} mt-5`}>
          Open hosted journey
        </Link>
      </section>

      <section className={card}>
        <h2 className="font-display text-xl font-bold text-ink">Placement and brand</h2>
        <fieldset className="mt-5">
          <legend className={eyebrow}>Where the offer shows</legend>
          <div className="mt-3 space-y-2">
            {placements.map((p) => (
              <label
                key={p.id}
                className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 ${
                  partner.placement === p.id ? "border-brand bg-brand-50" : "border-line bg-white"
                }`}
              >
                <input
                  type="radio"
                  name="placement"
                  checked={partner.placement === p.id}
                  onChange={() => {
                    onChange({ ...partner, placement: p.id });
                    void save({ placement: p.id });
                  }}
                  className="h-5 w-5 accent-brand"
                />
                <span className="font-medium text-ink">{p.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-6">
          <label htmlFor={colorId} className={eyebrow}>
            Brand colour
          </label>
          <div className="mt-2 flex items-center gap-3">
            <input
              id={colorId}
              type="color"
              value={partner.brand_color}
              onChange={(e) => onChange({ ...partner, brand_color: e.target.value })}
              onBlur={(e) => save({ brand_color: e.target.value })}
              className="h-12 w-16 cursor-pointer rounded-xl border border-line bg-white p-1"
            />
            <span className="font-mono text-sm text-ink">{partner.brand_color.toUpperCase()}</span>
          </div>
          <p className="mt-2 text-sm text-muted">Used on buttons in the hosted journey.</p>
        </div>
        <div className="mt-4">
          <ErrorNote message={error} />
        </div>
      </section>
    </div>
  );
}

/* ----------------------------------- Test ----------------------------------- */

function TestTab({
  partner,
  applications,
  refresh,
}: {
  partner: Partner;
  applications: SandboxApplication[];
  refresh: () => Promise<void>;
}) {
  const id = useId();
  const [pincode, setPincode] = useState("560001");
  const [income, setIncome] = useState(60000);
  const [employment, setEmployment] = useState<"salaried" | "self_employed">("salaried");
  const [cards, setCards] = useState<MatchedCard[] | null>(null);
  const [eligible, setEligible] = useState(0);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  const findCards = async () => {
    setError("");
    setBusy("match");
    const res = await journeyApi.match(partner.partner_key, { pincode, monthlyIncome: income, employment });
    setBusy("");
    if (res.ok) {
      setCards(res.data.cards);
      setEligible(res.data.eligibleCount);
      void refresh();
    } else setError(res.error);
  };

  const act = async (key: string, run: () => Promise<{ ok: boolean; error?: string }>) => {
    setError("");
    setBusy(key);
    const res = await run();
    setBusy("");
    if (!res.ok) setError(res.error ?? "Something went wrong.");
    await refresh();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
      <section className={card}>
        <h2 className="font-display text-xl font-bold text-ink">1. Match cards for a test profile</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          This calls the live Great.cards eligibility engine. The profile is not stored.
        </p>
        <form
          className="mt-5 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            void findCards();
          }}
        >
          <div>
            <label htmlFor={`${id}-pin`} className={label}>
              PIN code
            </label>
            <input
              id={`${id}-pin`}
              inputMode="numeric"
              maxLength={6}
              pattern="\d{6}"
              required
              value={pincode}
              onChange={(e) => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              className={input}
            />
          </div>
          <div>
            <label htmlFor={`${id}-inc`} className={label}>
              Monthly income (₹)
            </label>
            <input
              id={`${id}-inc`}
              type="number"
              min={0}
              step={5000}
              value={income}
              onChange={(e) => setIncome(Math.max(0, Number(e.target.value) || 0))}
              className={input}
            />
          </div>
          <div>
            <label htmlFor={`${id}-emp`} className={label}>
              Employment
            </label>
            <select
              id={`${id}-emp`}
              value={employment}
              onChange={(e) => setEmployment(e.target.value as "salaried" | "self_employed")}
              className={input}
            >
              <option value="salaried">Salaried</option>
              <option value="self_employed">Self-employed</option>
            </select>
          </div>
          <button type="submit" disabled={busy === "match"} className={primaryBtn}>
            {busy === "match" ? "Matching…" : "Find matching cards"}
          </button>
        </form>

        {cards ? (
          <div className="mt-6 space-y-3" aria-live="polite">
            <p className="text-sm text-muted">
              {cards.length === 0
                ? "No cards matched this profile."
                : `Showing ${cards.length} of ${eligible} eligible cards.`}
            </p>
            {cards.map((c) => (
              <div key={c.alias} className="rounded-2xl border border-line p-4">
                <p className="font-bold text-ink">{c.name}</p>
                <p className="mt-1 text-sm text-muted">
                  Joining {c.joiningFee} · Annual {c.annualFee}
                </p>
                {c.benefits.length > 0 ? <p className="mt-1 text-sm text-muted">{c.benefits.join(" · ")}</p> : null}
                <button
                  type="button"
                  className={`${ghostBtn} mt-3`}
                  disabled={busy !== ""}
                  onClick={() => act(`start-${c.alias}`, () => sandboxApi.startApplication(c))}
                >
                  {busy === `start-${c.alias}` ? "Starting…" : "Start test application"}
                </button>
              </div>
            ))}
          </div>
        ) : null}
      </section>

      <section className={card}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-ink">2. Play the bank</h2>
          <button type="button" className={ghostBtn} onClick={() => void refresh()}>
            Refresh
          </button>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Move each test application forward, or decline it, and watch the events arrive. Applications started from the
          hosted journey appear here too.
        </p>
        <div className="mt-4">
          <ErrorNote message={error} />
        </div>
        {applications.length === 0 ? (
          <p className="mt-6 rounded-2xl border border-dashed border-line p-6 text-center text-muted">
            No test applications yet. Match cards and start one.
          </p>
        ) : (
          <ul className="mt-5 space-y-3">
            {applications.map((a) => {
              const done = a.declined || a.stage >= 4;
              const status = a.declined ? "Declined" : stageLabels[a.stage - 1];
              return (
                <li key={a.id} className="rounded-2xl border border-line p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-bold text-ink">{a.card_name}</p>
                      <p className="mt-0.5 font-mono text-xs text-muted">
                        {a.reference} · {a.source === "hosted" ? "hosted journey" : "console"}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider ${
                        a.declined ? "bg-ink text-white" : a.stage >= 3 ? "bg-ok-50 text-ok" : "bg-brand-50 text-brand"
                      }`}
                    >
                      {status}
                    </span>
                  </div>
                  {!done ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        className={ghostBtn}
                        disabled={busy !== ""}
                        onClick={() => act(`adv-${a.id}`, () => sandboxApi.advanceApplication(a.reference))}
                      >
                        Simulate: {stageLabels[a.stage]}
                      </button>
                      {a.stage <= 2 ? (
                        <button
                          type="button"
                          className={ghostBtn}
                          disabled={busy !== ""}
                          onClick={() => act(`dec-${a.id}`, () => sandboxApi.advanceApplication(a.reference, true))}
                        >
                          Simulate: decline
                        </button>
                      ) : null}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

/* ---------------------------------- Events ---------------------------------- */

function EventsTab({ events, refresh }: { events: SandboxEvent[]; refresh: () => Promise<void> }) {
  return (
    <section className={card}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-bold text-ink">Event log</h2>
        <button type="button" className={ghostBtn} onClick={() => void refresh()}>
          Refresh
        </button>
      </div>
      <p className="mt-2 text-sm text-muted">
        What your webhook would receive. References only, never a user&apos;s name, phone number or income.
      </p>
      {events.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-line p-6 text-center text-muted">No events yet.</p>
      ) : (
        <div className="mt-5 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[640px] text-left text-[15px]">
            <thead className="bg-surface font-mono text-xs uppercase tracking-wider text-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Time</th>
                <th scope="col" className="px-4 py-3 font-medium">Event</th>
                <th scope="col" className="px-4 py-3 font-medium">Reference</th>
                <th scope="col" className="px-4 py-3 font-medium">Placement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {events.slice(0, 200).map((e) => (
                <tr key={e.id}>
                  <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs text-muted">
                    {new Date(e.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "medium" })}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-sm font-semibold text-ink">{e.type}</td>
                  <td className="px-4 py-2.5 font-mono text-xs text-muted">{e.detail.reference ?? "n/a"}</td>
                  <td className="px-4 py-2.5 text-muted">{e.placement ?? "n/a"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

/* -------------------------------- Dashboard -------------------------------- */

function DashboardTab({ events }: { events: SandboxEvent[] }) {
  const stats = useMemo(() => {
    const count = (type: string, list = events) => list.filter((e) => e.type === type).length;
    const byPlacement = placements.map((p) => {
      const list = events.filter((e) => e.placement === p.id);
      return {
        label: p.label,
        taps: count("offer.clicked", list),
        apps: count("application.started", list),
        approved: count("application.approved", list),
        declined: count("application.declined", list),
      };
    });
    const apps = count("application.started");
    const approved = count("application.approved");
    const declined = count("application.declined");
    const decided = approved + declined;
    return {
      taps: count("offer.clicked"),
      matches: count("match.completed"),
      apps,
      approved,
      payouts: count("payout.recorded"),
      approvalRate: decided > 0 ? Math.round((approved / decided) * 100) : null,
      byPlacement: byPlacement.filter((r) => r.taps + r.apps > 0),
    };
  }, [events]);

  const tiles = [
    { label: "Offer taps", value: stats.taps },
    { label: "Matches shown", value: stats.matches },
    { label: "Applications", value: stats.apps },
    { label: "Approved", value: stats.approved },
    { label: "Test payouts recorded", value: stats.payouts },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {tiles.map((t) => (
          <div key={t.label} className="rounded-3xl border border-line bg-white p-5">
            <p className={eyebrow}>{t.label}</p>
            <p className="mt-2 font-display text-4xl font-extrabold text-ink">{t.value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <section className={card}>
          <h2 className="font-display text-xl font-bold text-ink">By placement</h2>
          {stats.byPlacement.length === 0 ? (
            <p className="mt-4 text-muted">Run a test application to see placement performance.</p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[480px] text-left text-[15px]">
                <thead className="font-mono text-xs uppercase tracking-wider text-muted">
                  <tr>
                    <th scope="col" className="py-2 pr-4 font-medium">Placement</th>
                    <th scope="col" className="py-2 pr-4 font-medium">Taps</th>
                    <th scope="col" className="py-2 pr-4 font-medium">Applied</th>
                    <th scope="col" className="py-2 pr-4 font-medium">Approved</th>
                    <th scope="col" className="py-2 font-medium">Declined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {stats.byPlacement.map((r) => (
                    <tr key={r.label}>
                      <th scope="row" className="py-3 pr-4 font-semibold text-ink">{r.label}</th>
                      <td className="py-3 pr-4 font-mono">{r.taps}</td>
                      <td className="py-3 pr-4 font-mono">{r.apps}</td>
                      <td className="py-3 pr-4 font-mono">{r.approved}</td>
                      <td className="py-3 font-mono">{r.declined}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <section className="stage rounded-3xl p-7">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-sky">Source health</p>
          <p className="mt-2 font-display text-4xl font-extrabold">
            {stats.approvalRate === null ? "No decisions yet" : `${stats.approvalRate}% approved`}
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-white/70">
            In production this is the number issuers watch. In the sandbox it only reflects the decisions you simulate.
          </p>
        </section>
      </div>
      <p className="text-sm text-muted">Sandbox figures are test data. Earnings are shown as counts because commercials are agreed per partner.</p>
    </div>
  );
}

/* ---------------------------------- Console ---------------------------------- */

type Tab = "setup" | "test" | "events" | "dashboard";
const tabs: { id: Tab; label: string }[] = [
  { id: "setup", label: "Setup" },
  { id: "test", label: "Test" },
  { id: "events", label: "Events" },
  { id: "dashboard", label: "Dashboard" },
];

function Console({ partner: initial, email }: { partner: Partner; email: string }) {
  const [partner, setPartner] = useState(initial);
  const [tab, setTab] = useState<Tab>("setup");
  const [applications, setApplications] = useState<SandboxApplication[]>([]);
  const [events, setEvents] = useState<SandboxEvent[]>([]);
  const [error, setError] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);

  const refresh = useCallback(async () => {
    const [a, e] = await Promise.all([sandboxApi.applications(), sandboxApi.events()]);
    if (a.ok) setApplications(a.data);
    if (e.ok) setEvents(e.data);
    setError(!a.ok ? a.error : !e.ok ? e.error : "");
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial load from the backend
    void refresh();
  }, [refresh]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className={eyebrow}>Sandbox · test data only</p>
          <h2 className="mt-1 font-display text-3xl font-bold text-ink">{partner.company}</h2>
          <p className="mt-1 text-sm text-muted">Signed in as {email}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {confirmReset ? (
            <>
              <button
                type="button"
                className={ghostBtn}
                onClick={async () => {
                  await sandboxApi.reset();
                  setConfirmReset(false);
                  await refresh();
                }}
              >
                Confirm: delete test data
              </button>
              <button type="button" className={ghostBtn} onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
            </>
          ) : (
            <button type="button" className={ghostBtn} onClick={() => setConfirmReset(true)}>
              Reset sandbox
            </button>
          )}
          <button type="button" className={ghostBtn} onClick={() => void sandboxApi.signOut()}>
            Sign out
          </button>
        </div>
      </div>

      <div role="tablist" aria-label="Sandbox sections" className="mt-8 flex flex-wrap gap-2 border-b border-line pb-4">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`min-h-11 rounded-full px-5 text-[15px] font-semibold transition-colors ${
              tab === t.id ? "bg-ink text-white" : "bg-surface text-ink hover:bg-brand-50 hover:text-brand"
            }`}
          >
            {t.label}
            {t.id === "events" && events.length > 0 ? (
              <span className="ml-2 font-mono text-xs opacity-70">{events.length}</span>
            ) : null}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <ErrorNote message={error} />
      </div>

      <div role="tabpanel" className="mt-6">
        {tab === "setup" ? <SetupTab partner={partner} onChange={setPartner} /> : null}
        {tab === "test" ? <TestTab partner={partner} applications={applications} refresh={refresh} /> : null}
        {tab === "events" ? <EventsTab events={events} refresh={refresh} /> : null}
        {tab === "dashboard" ? <DashboardTab events={events} /> : null}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-brand-50 p-6">
        <p className="max-w-xl text-base font-medium text-ink">
          Ready to move from test data to your real users? Commercials and timelines are agreed on a call.
        </p>
        <Link href="/get-access?intent=talk" className={primaryBtn}>
          Talk to us
        </Link>
      </div>
    </div>
  );
}

/* ----------------------------------- Root ----------------------------------- */

type View =
  | { kind: "loading" }
  | { kind: "signed-out" }
  | { kind: "onboarding"; email: string }
  | { kind: "ready"; email: string; partner: Partner }
  | { kind: "error"; message: string };

export function SandboxConsole() {
  const [view, setView] = useState<View>({ kind: "loading" });

  useEffect(() => {
    if (apiMode === "mock") return;
    let active = true;

    const load = async (email: string | undefined) => {
      if (!email) return active && setView({ kind: "signed-out" });
      const res = await sandboxApi.partner();
      if (!active) return;
      if (!res.ok) return setView({ kind: "error", message: res.error });
      setView(res.data ? { kind: "ready", email, partner: res.data } : { kind: "onboarding", email });
    };

    void sandboxApi.session().then((s) => load(s?.user.email));
    const off = sandboxApi.onAuthChange((s) => void load(s?.user.email));
    return () => {
      active = false;
      off();
    };
  }, []);

  if (apiMode === "mock") {
    return (
      <div className={`${card} mx-auto max-w-xl`}>
        <h2 className="font-display text-2xl font-bold text-ink">Sandbox is not connected</h2>
        <p className="mt-3 text-base leading-relaxed text-muted">
          This build has no backend configured. Set the Supabase variables in <code>.env.local</code> and restart.
        </p>
      </div>
    );
  }

  if (view.kind === "loading") {
    return <div className="mx-auto min-h-64 max-w-xl animate-pulse rounded-3xl bg-surface" aria-busy="true" />;
  }
  if (view.kind === "error") return <ErrorNote message={view.message} />;
  if (view.kind === "signed-out") return <SignIn />;
  if (view.kind === "onboarding") {
    return (
      <div>
        <p className="mb-4 text-center text-sm text-muted">
          Signed in as {view.email}.{" "}
          <button type="button" className="font-semibold text-brand underline" onClick={() => void sandboxApi.signOut()}>
            Sign out
          </button>
        </p>
        <Onboarding onCreated={(partner) => setView({ kind: "ready", email: view.email, partner })} />
      </div>
    );
  }
  return <Console partner={view.partner} email={view.email} />;
}
