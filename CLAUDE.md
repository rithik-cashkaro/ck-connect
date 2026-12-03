# Project context for Claude Code

## What this is
CashKaro Connect: a B2B product that lets consumer apps offer credit cards to their users through a hosted link, an embedded widget or an API. Partners earn a share of the issuer payout per approved card. Cards first; loans, travel and shopping cashback later.

## Who the site speaks to
Senior decision makers: founders, business heads, VPs and directors of product, senior PMs. Not junior PMs, not hobby developers. Copy should be about revenue, effort and risk. Independent builders may use the sandbox but are not the focus.

## Decisions already made (owner: Rithik, CashKaro)
- Frontend and backend stay separate from day one. Backend will likely be Supabase / SQL. Do not add server logic to the Next.js app.
- Pricing on the site is "talk to us". Never publish a revenue share.
- Sandbox access: anyone with a work email (free mail domains are rejected in `lib/api.ts`).
- Design: structure and developer-first feel of Swiggy's Builders Club page (numbered eyebrows like `01 / PLATFORM`, stat tiles, path cards, code block) with CashKaro's colours and tone. Not neo-brutalist.
- Brand tokens read from cashkaro.com: blue `#0036DA`, ink `#262626`, font Figtree. Tokens live in `frontend/src/app/globals.css`.
- Prototypes must always be working and clickable.

## Rules for content
- Every public figure needs a source. Current sourced figures are in `frontend/src/lib/site.ts` (20 banks, 150+ cards, from great.cards).
- Calculator presets are planning assumptions, labelled as such. Replace with observed rates when pilots run.
- Do not claim regulatory positions that legal has not approved. See `docs/open-questions.md`.
- Plain English, no hype.

## Frontend notes
- Next.js 16 (App Router), TypeScript, Tailwind v4. Read `frontend/AGENTS.md`: this Next.js version differs from older ones; check `node_modules/next/dist/docs/` before using unfamiliar APIs.
- Fonts are self-hosted through `@fontsource-variable/*`.
- `src/lib/api.ts` is the only backend boundary. With no `NEXT_PUBLIC_API_BASE_URL` it runs in mock mode and sends nothing.
- `src/lib/demo.ts` holds demo-only data and an illustrative matching rule.

## Next up
1. Backend: `POST /v1/leads` first (see `docs/api-contract.md`), then sandbox accounts.
2. Replace the text wordmark with the official logo.
3. Resolve `docs/open-questions.md` before public launch.
4. Partner console and dashboard (prototype exists on a Claude design canvas).
