"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import {
  defaultInputs,
  estimate,
  formatCount,
  formatInr,
  formatInrCompact,
  presets,
  verdict,
  type CalcInputs,
  type Preset,
} from "@/lib/calc";

type SliderProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (n: number) => void;
};

function Slider({ label, value, min, max, step, onChange }: SliderProps) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[15px] font-medium text-ink">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-sm font-semibold text-brand">
          {value}%
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-8 w-full"
      />
    </div>
  );
}

export function Calculator({ compact = false }: { compact?: boolean }) {
  const [inputs, setInputs] = useState<CalcInputs>(defaultInputs);
  const [presetId, setPresetId] = useState<Preset["id"] | "custom">("finance");
  const [copied, setCopied] = useState(false);
  const mauId = useId();
  const shareId = useId();

  const result = useMemo(() => estimate(inputs), [inputs]);
  const v = verdict(result.monthly);

  const set = (patch: Partial<CalcInputs>, custom = true) => {
    setInputs((prev) => ({ ...prev, ...patch }));
    if (custom) setPresetId("custom");
    setCopied(false);
  };

  const applyPreset = (p: Preset) => {
    setInputs((prev) => ({ ...prev, tapRate: p.tapRate, applyRate: p.applyRate, approvalRate: p.approvalRate }));
    setPresetId(p.id);
    setCopied(false);
  };

  const summary =
    `With ${formatCount(inputs.mau)} monthly users, a credit card offer on one screen is estimated to earn ` +
    `${formatInr(result.monthly)} a month (${formatInr(result.yearly)} a year). ` +
    `Assumptions: ${inputs.tapRate}% of users tap the offer, ${inputs.applyRate}% of those apply, ` +
    `${inputs.approvalRate}% are approved, ${formatInr(inputs.sharePerCard)} earned per approved card (illustrative). ` +
    `Effort: one snippet. Proposal: a 60-day pilot on one screen.`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const funnel = [
    { label: "Monthly users", value: inputs.mau },
    { label: "Tap the offer", value: result.taps },
    { label: "Apply", value: result.applications },
    { label: "Approved", value: result.approvals },
  ];

  const talkHref = `/get-access?intent=talk&mau=${Math.round(inputs.mau)}&monthly=${Math.round(result.monthly)}`;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section aria-label="Your inputs" className="rounded-3xl border border-line bg-white p-6 sm:p-8">
        <fieldset>
          <legend className="font-mono text-xs font-medium uppercase tracking-widest text-muted">Start from</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {presets.map((p) => {
              const active = presetId === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={active}
                  title={p.hint}
                  onClick={() => applyPreset(p)}
                  className={`min-h-11 rounded-lg border px-3.5 text-sm font-semibold transition-colors ${
                    active
                      ? "border-brand bg-brand text-white"
                      : "border-line bg-white text-ink hover:border-brand hover:text-brand"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-7 space-y-6">
          <div>
            <label htmlFor={mauId} className="text-[15px] font-medium text-ink">
              Monthly active users
            </label>
            <input
              id={mauId}
              type="number"
              inputMode="numeric"
              min={0}
              step={10000}
              value={inputs.mau}
              onChange={(e) => set({ mau: Math.max(0, Number(e.target.value) || 0) }, false)}
              className="mt-2 min-h-12 w-full rounded-lg border border-line px-3.5 font-mono text-lg font-semibold text-ink"
            />
          </div>
          <Slider label="Users who tap the card offer" value={inputs.tapRate} min={0.5} max={10} step={0.5} onChange={(n) => set({ tapRate: n })} />
          <Slider label="Of those, start an application" value={inputs.applyRate} min={1} max={40} step={1} onChange={(n) => set({ applyRate: n })} />
          <Slider label="Of those, approved by the bank" value={inputs.approvalRate} min={5} max={60} step={1} onChange={(n) => set({ approvalRate: n })} />
          <div>
            <label htmlFor={shareId} className="text-[15px] font-medium text-ink">
              Your earning per approved card (₹)
            </label>
            <input
              id={shareId}
              type="number"
              inputMode="numeric"
              min={0}
              step={50}
              value={inputs.sharePerCard}
              onChange={(e) => set({ sharePerCard: Math.max(0, Number(e.target.value) || 0) }, false)}
              className="mt-2 min-h-12 w-full rounded-lg border border-line px-3.5 font-mono text-lg font-semibold text-ink"
            />
            <p className="mt-2 text-sm text-muted">
              Illustrative. Your actual share is agreed on a call and depends on volume and user profile.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Estimate" aria-live="polite" className="flex flex-col gap-6">
        <div className="stage rounded-3xl p-6 sm:p-8">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-sky">Estimated monthly revenue</p>
          <p className="text-shine mt-2 pb-1 font-display text-6xl font-extrabold tracking-tight sm:text-7xl">{formatInrCompact(result.monthly)}</p>
          <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/20 pt-5">
            <div>
              <dt className="text-sm text-white/60">A year</dt>
              <dd className="text-xl font-bold">{formatInrCompact(result.yearly)}</dd>
            </div>
            <div>
              <dt className="text-sm text-white/60">Per 1,000 users a month</dt>
              <dd className="text-xl font-bold">{formatInr(result.per1000Users)}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-3xl border border-line bg-white p-6">
          <h3 className="font-mono text-xs font-medium uppercase tracking-widest text-muted">The funnel behind it</h3>
          <table className="mt-3 w-full text-left text-[15px]">
            <tbody className="divide-y divide-line">
              {funnel.map((f) => (
                <tr key={f.label}>
                  <th scope="row" className="py-2.5 font-medium text-ink">
                    {f.label}
                  </th>
                  <td className="py-2.5 text-right font-mono font-semibold text-ink">{formatCount(f.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-3xl border border-line bg-surface p-6">
          <h3 className="font-mono text-xs font-medium uppercase tracking-widest text-muted">Read this plainly</h3>
          <p className="mt-2 text-lg font-medium leading-snug text-ink">{v.text}</p>
        </div>

        {!compact ? (
          <div className="rounded-3xl border border-dashed border-line bg-white p-6">
            <h3 className="font-mono text-xs font-medium uppercase tracking-widest text-muted">Summary you can forward</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink">{summary}</p>
          </div>
        ) : null}

        <div className="flex flex-wrap gap-3">
          <Link
            href={talkHref}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-b from-[#3462ff] to-brand px-6 font-semibold text-white shadow-[0_10px_30px_-8px_rgba(0,54,218,0.8)] transition-transform hover:-translate-y-0.5"
          >
            Talk to us about these numbers
          </Link>
          {!compact ? (
            <button
              type="button"
              onClick={copy}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-line bg-white px-6 font-semibold text-ink hover:border-brand hover:text-brand"
            >
              {copied ? "Copied" : "Copy summary"}
            </button>
          ) : (
            <Link
              href="/calculator"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-line bg-white px-6 font-semibold text-ink hover:border-brand hover:text-brand"
            >
              Open full calculator
            </Link>
          )}
        </div>
        <p className="text-sm text-muted">
          Estimates are planning figures, not a commitment. Starting rates are assumptions you should replace with your own.
        </p>
      </section>
    </div>
  );
}
