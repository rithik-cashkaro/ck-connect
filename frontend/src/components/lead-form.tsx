"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useId, useState } from "react";
import { apiMode, createLead, validateWorkEmail, type LeadIntent } from "@/lib/api";
import { formatCount, formatInr } from "@/lib/calc";
import { appCategories, userBands } from "@/lib/site";

const roles = [
  "Founder or CEO",
  "Business or P&L head",
  "VP or Director, Product",
  "Senior Product Manager",
  "Partnerships or Growth",
  "Engineering",
  "Other",
] as const;

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "error"; message: string } | { kind: "done"; mode: "live" | "mock" };

export function LeadForm() {
  const params = useSearchParams();
  const initialIntent: LeadIntent = params.get("intent") === "talk" ? "talk" : "sandbox";
  const mau = Number(params.get("mau")) || 0;
  const monthly = Number(params.get("monthly")) || 0;
  const hasEstimate = mau > 0 && monthly > 0;

  const [intent, setIntent] = useState<LeadIntent>(initialIntent);
  const [attach, setAttach] = useState(hasEstimate);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [emailError, setEmailError] = useState<string | null>(null);
  const id = useId();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const workEmail = String(data.get("workEmail") ?? "");
    const err = validateWorkEmail(workEmail);
    setEmailError(err);
    if (err) return;

    setStatus({ kind: "sending" });
    const result = await createLead({
      intent,
      name: String(data.get("name") ?? ""),
      workEmail,
      company: String(data.get("company") ?? ""),
      role: String(data.get("role") ?? ""),
      appCategory: String(data.get("appCategory") ?? ""),
      monthlyUsers: String(data.get("monthlyUsers") ?? ""),
      message: String(data.get("message") ?? "") || undefined,
      website: String(data.get("website") ?? ""),
      estimate: attach && hasEstimate ? { mau, monthly } : undefined,
    });
    setStatus(result.ok ? { kind: "done", mode: result.mode } : { kind: "error", message: result.error });
  };

  if (status.kind === "done") {
    return (
      <div role="status" className="rounded-3xl border border-ok-50 bg-ok-50 p-8">
        <h2 className="text-2xl font-bold text-ink">
          {intent === "sandbox" ? "Sandbox request received" : "Thanks. We will be in touch."}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-ink">
          {intent === "sandbox"
            ? "Your sandbox is self-serve: sign in with the same work email to open it now."
            : "Someone from the Connect team will reply to the address you gave."}
        </p>
        {intent === "sandbox" ? (
          <Link href="/sandbox" className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-6 font-semibold text-white hover:bg-brand-600">
            Open the sandbox
          </Link>
        ) : null}
        {status.mode === "mock" ? (
          <p className="mt-4 rounded-lg bg-white px-4 py-3 font-mono text-sm text-muted">
            Preview build: the backend is not connected, so this request was not sent or stored.
          </p>
        ) : null}
      </div>
    );
  }

  const input = "mt-1.5 min-h-12 w-full rounded-lg border border-line bg-white px-3.5 text-base text-ink";
  const label = "text-[15px] font-medium text-ink";

  return (
    <form onSubmit={onSubmit} noValidate={false} className="relative rounded-3xl border border-line bg-white p-6 sm:p-8">
      <fieldset>
        <legend className={label}>What do you need?</legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          {(
            [
              { value: "sandbox", title: "Open a sandbox", body: "Test data, any work email, no contract." },
              { value: "talk", title: "Talk to us", body: "Commercials, timelines and a live walkthrough." },
            ] as const
          ).map((o) => (
            <label
              key={o.value}
              className={`flex cursor-pointer gap-3 rounded-xl border p-4 ${intent === o.value ? "border-brand bg-brand-50" : "border-line bg-white"}`}
            >
              <input type="radio" name="intent" value={o.value} checked={intent === o.value} onChange={() => setIntent(o.value)} className="mt-1 h-5 w-5 accent-brand" />
              <span>
                <span className="block font-semibold text-ink">{o.title}</span>
                <span className="block text-sm text-muted">{o.body}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            Full name
          </label>
          <input id={`${id}-name`} name="name" required autoComplete="name" className={input} />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>
            Work email
          </label>
          <input
            id={`${id}-email`}
            name="workEmail"
            type="email"
            required
            autoComplete="email"
            aria-invalid={emailError ? true : undefined}
            aria-describedby={emailError ? `${id}-email-err` : undefined}
            onChange={() => emailError && setEmailError(null)}
            className={input}
          />
          {emailError ? (
            <p id={`${id}-email-err`} role="alert" className="mt-1.5 text-sm font-medium text-red-800">
              {emailError}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor={`${id}-company`} className={label}>
            Company
          </label>
          <input id={`${id}-company`} name="company" required autoComplete="organization" className={input} />
        </div>
        <div>
          <label htmlFor={`${id}-role`} className={label}>
            Your role
          </label>
          <select id={`${id}-role`} name="role" required defaultValue="" className={input}>
            <option value="" disabled>
              Select
            </option>
            {roles.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-cat`} className={label}>
            Type of product
          </label>
          <select id={`${id}-cat`} name="appCategory" required defaultValue="" className={input}>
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
          <select id={`${id}-users`} name="monthlyUsers" required defaultValue="" className={input}>
            <option value="" disabled>
              Select
            </option>
            {userBands.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor={`${id}-msg`} className={label}>
          Anything we should know? <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea id={`${id}-msg`} name="message" rows={3} className={`${input} py-3`} />
      </div>

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {hasEstimate ? (
        <label className="mt-5 flex items-start gap-3 rounded-xl bg-surface p-4">
          <input type="checkbox" checked={attach} onChange={(e) => setAttach(e.target.checked)} className="mt-1 h-5 w-5 accent-brand" />
          <span className="text-[15px] text-ink">
            Attach my calculator estimate: {formatCount(mau)} monthly users, {formatInr(monthly)} a month.
          </span>
        </label>
      ) : null}

      {status.kind === "error" ? (
        <p role="alert" className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-[15px] font-medium text-red-800">
          {status.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-gradient-to-b from-[#3462ff] to-brand px-7 text-base font-semibold text-white shadow-[0_10px_30px_-8px_rgba(0,54,218,0.8)] disabled:opacity-60 sm:w-auto"
      >
        {status.kind === "sending" ? "Sending…" : intent === "sandbox" ? "Request sandbox access" : "Request a call"}
      </button>
      <p className="mt-4 text-sm text-muted">
        We use these details only to respond to this request.
        {apiMode === "mock" ? " Preview build: submissions are not sent." : ""}
      </p>
    </form>
  );
}
