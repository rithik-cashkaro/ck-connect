import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "inverse";
  className?: string;
};

const base =
  "inline-flex min-h-12 items-center justify-center rounded-lg px-5 text-base font-semibold transition-colors";

const variants = {
  primary: "bg-brand text-white hover:bg-brand-600",
  secondary: "border border-line bg-white text-ink hover:border-brand hover:text-brand",
  inverse: "bg-white text-brand hover:bg-brand-50",
} as const;

export function ButtonLink({ href, children, variant = "primary", className = "" }: ButtonProps) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Numbered section label, e.g. "01 / PLATFORM". */
export function Eyebrow({ index, children }: { index?: string; children: ReactNode }) {
  return (
    <p className="font-mono text-xs font-medium uppercase tracking-widest text-brand">
      {index ? <span className="text-muted">{index} / </span> : null}
      {children}
    </p>
  );
}

export function SectionHeading({
  index,
  label,
  title,
  intro,
}: {
  index?: string;
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-2xl">
      <Eyebrow index={index}>{label}</Eyebrow>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{title}</h2>
      {intro ? <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p> : null}
    </div>
  );
}

export function Tag({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "brand" | "ok" }) {
  const tones = {
    neutral: "border-line bg-surface text-muted",
    brand: "border-brand-100 bg-brand-50 text-brand",
    ok: "border-ok-50 bg-ok-50 text-ok",
  } as const;
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function CodeBlock({ title, code }: { title?: string; code: string }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-ink/10 bg-[#0f172a] text-left">
      {title ? (
        <figcaption className="border-b border-white/10 px-4 py-2 font-mono text-xs text-slate-300">
          {title}
        </figcaption>
      ) : null}
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-slate-100">
        <code>{code}</code>
      </pre>
    </figure>
  );
}
