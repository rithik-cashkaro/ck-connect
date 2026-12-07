# Project context for Claude Code

## What this is
CashKaro Connect: a B2B product that lets consumer apps offer credit cards to their users through a hosted link, an embedded widget or an API. Partners earn a share of the issuer payout per approved card. Cards first; loans, travel and shopping cashback later.

## Who the site speaks to
Senior decision makers: founders, business heads, VPs and directors of product, senior PMs. Not junior PMs, not hobby developers. Copy should be about revenue, effort and risk. Independent builders may use the sandbox but are not the focus.

## Decisions already made (owner: Rithik, CashKaro)
- Frontend and backend stay separate from day one. Backend is Supabase (project `ck-connect`, Mumbai, free plan). Do not add server logic to the Next.js app.
- Sandbox: email-link sign-in, instant access for any work email, real Great.cards matching with simulated bank decisions, one user per company in v1.
- Card data and matching come from the Great.cards MCP server (`https://bk-api.bankkaro.com/mcp`, no auth), called from the `journey` edge function.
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
- `src/lib/api.ts` is the only backend boundary (Supabase client, edge functions, RPCs). Without the two `NEXT_PUBLIC_SUPABASE_*` variables it runs in mock mode and sends nothing.
- `/sandbox` is the partner console; `/try?partner=KEY` is the hosted test journey.
- `src/lib/demo.ts` holds demo-only data and an illustrative matching rule.

## Backend notes
- Source of truth: `backend/supabase/migrations` and `backend/supabase/functions`. Deployed with the Supabase MCP tools or CLI.
- Tables: `leads` (service role only), `partners`, `sandbox_applications`, `sandbox_events`. Row-level security on all; clients have read access to their own rows and write only through `sandbox_*` RPCs.
- Privileged SECURITY DEFINER bodies live in the unexposed `private` schema; `public.sandbox_*` are SECURITY INVOKER wrappers. Keep new privileged functions in `private`.
- The database is Postgres (Supabase), not MySQL.
- Edge functions: `leads` and `journey`, both public (`verify_jwt` off) with their own validation and limits.
- The sandbox stores no end-user data. PIN code and income are passed to Great.cards for the eligibility check and discarded.

## Next up
1. Deploy the frontend and set the Supabase Auth site URL to the deployed address (sign-in links currently return to `http://localhost:3000`).
2. Custom email sender for sign-in links (built-in Supabase email is rate-limited).
3. Publish the real `widget.js`; the console shows the snippet as a preview.
4. Replace the text wordmark with the official logo.
5. Resolve `docs/open-questions.md` before public launch.
