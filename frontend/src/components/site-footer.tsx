import Link from "next/link";
import { site } from "@/lib/site";
import { Wordmark } from "./site-header";
import { Container } from "./ui";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/#platform", label: "Platform" },
      { href: "/#how-it-works", label: "How it works" },
      { href: "/#what-you-get", label: "What you get" },
      { href: "/calculator", label: "Revenue calculator" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/demo", label: "Live demo" },
      { href: "/docs", label: "Docs preview" },
      { href: "/pitch", label: "One-page brief" },
      { href: "/#faq", label: "FAQ" },
    ],
  },
  {
    title: "Get started",
    links: [
      { href: "/get-access", label: "Open a sandbox" },
      { href: "/get-access?intent=talk", label: "Talk to us" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="no-print bg-night text-white">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">{site.tagline}</p>
          <p className="mt-4 text-sm text-white/60">From the team behind CashKaro and Great.cards.</p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-white/50">{col.title}</h2>
            <ul className="mt-4 space-y-1">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-9 items-center text-[15px] text-white/85 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>
      <Container className="border-t border-white/10 py-6 text-sm text-white/50">
        <p>
          Credit cards are issued by the respective banks at their sole discretion. {site.name} refers users and does
          not issue credit.
        </p>
        <p className="mt-2">© 2026 CashKaro. All rights reserved.</p>
      </Container>
    </footer>
  );
}
