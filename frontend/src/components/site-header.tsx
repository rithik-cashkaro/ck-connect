import Link from "next/link";
import { nav, site } from "@/lib/site";
import { ButtonLink, Container } from "./ui";

export function Wordmark() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
      {/* TODO(brand): swap for the official CashKaro logo file once supplied. */}
      <span className="font-display text-xl font-extrabold tracking-tight text-white">CashKaro</span>
      <span className="rounded-full bg-gradient-to-r from-electric to-brand px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-white">
        Connect
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-white/10 bg-night/85 backdrop-blur-xl">
      <Container className="flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2">
        <Wordmark />
        <nav aria-label="Primary" className="order-3 w-full overflow-x-auto md:order-none md:w-auto">
          <ul className="flex items-center gap-1 whitespace-nowrap text-[15px] font-medium text-white/70">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-full px-3.5 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink href="/get-access?intent=talk" className="min-h-11 px-5 text-[15px]">
          Talk to us
        </ButtonLink>
      </Container>
    </header>
  );
}
