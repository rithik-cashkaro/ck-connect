# CashKaro Connect

Embedded credit cards for consumer apps. Partners add one integration; CashKaro runs issuers, the application journey and support.

| Folder | What it is | Status |
|---|---|---|
| `frontend/` | Marketing site, calculator, live demo, lead form, one-page brief, docs preview, sandbox console (Next.js) | Built |
| `backend/` | Supabase: leads, sandbox accounts, live card matching, test applications and events | Sandbox live |
| `docs/` | API contract, decisions, open questions | Living |

Frontend and backend are separate projects. The frontend talks to the backend only through `frontend/src/lib/api.ts`.

## Run the frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

`npm run build` and `npm run lint` must both pass before merging.

## Before this goes public

See `docs/open-questions.md`. Several claims on the site need business or legal sign-off.
