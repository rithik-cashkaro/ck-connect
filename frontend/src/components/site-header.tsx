import Link from "next/link";
import { nav, site } from "@/lib/site";
import { ButtonLink, Container } from "./ui";

export function Wordmark() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label={`${site.name} home`}>
      {/* TODO(brand): swap for the official CashKaro logo file once supplied. */}
      <span className="text-xl font-extrabold tracking-tight text-ink">
        Cash<span className="text-brand">Karo</span>
      </span>
      <span className="rounded-md bg-brand px-2 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-white">
        Connect
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
      <Container className="flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2">
        <Wordmark />
        <nav aria-label="Primary" className="order-3 w-full overflow-x-auto md:order-none md:w-auto">
          <ul className="flex items-center gap-1 whitespace-nowrap text-[15px] font-medium text-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-md px-3 hover:bg-surface hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink href="/get-access?intent=talk" className="min-h-11 px-4 text-[15px]">
          Talk to us
        </ButtonLink>
      </Container>
    </header>
  );
}
