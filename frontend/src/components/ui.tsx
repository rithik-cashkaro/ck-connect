import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "inverse" | "ghost";
  className?: string;
};

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition-all duration-200";

const variants = {
  primary:
    "bg-gradient-to-b from-[#3462ff] to-brand text-white shadow-[0_10px_30px_-8px_rgba(0,54,218,0.8)] hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-8px_rgba(0,54,218,0.9)]",
  secondary: "border border-line bg-white text-ink hover:border-brand hover:text-brand",
  inverse: "bg-white text-brand hover:-translate-y-0.5 hover:bg-brand-50",
  ghost: "border border-white/25 bg-white/5 text-white backdrop-blur hover:border-white/60 hover:bg-white/10",
} as const;

export function ButtonLink({ href, children, variant = "primary", className = "" }: ButtonProps) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Numbered section label, e.g. "01 / PLATFORM". */
export function Eyebrow({ index, children, dark = false }: { index?: string; children: ReactNode; dark?: boolean }) {
  return (
    <p className={`font-mono text-xs font-medium uppercase tracking-[0.2em] ${dark ? "text-sky" : "text-brand"}`}>
      {index ? <span className={dark ? "text-white/50" : "text-muted"}>{index} / </span> : null}
      {children}
    </p>
  );
}

export function SectionHeading({
  index,
  label,
  title,
  intro,
  dark = false,
}: {
  index?: string;
  label: string;
  title: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <Eyebrow index={index} dark={dark}>
        {label}
      </Eyebrow>
      <h2 className={`mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl ${dark ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {intro ? <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{intro}</p> : null}
    </div>
  );
}

/** Dark title band for inner pages. */
export function PageHero({ label, title, intro, children }: { label: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <section className="stage">
      <Container className="py-16 lg:py-20">
        <div className="animate-rise">
          <Eyebrow dark>{label}</Eyebrow>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">{title}</h1>
          {intro ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">{intro}</p> : null}
          {children}
        </div>
      </Container>
    </section>
  );
}

export function Tag({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "brand" | "ok" | "dark" }) {
  const tones = {
    neutral: "border-line bg-surface text-muted",
    brand: "border-brand-100 bg-brand-50 text-brand",
    ok: "border-ok-50 bg-ok-50 text-ok",
    dark: "border-white/20 bg-white/10 text-white",
  } as const;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function CodeBlock({ title, code }: { title?: string; code: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-white/10 bg-night-800 text-left shadow-2xl shadow-night/40">
      <figcaption className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5 font-mono text-xs text-white/60">
        <span aria-hidden="true" className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </span>
        {title}
      </figcaption>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-sky">
        <code>{code}</code>
      </pre>
    </figure>
  );
}
