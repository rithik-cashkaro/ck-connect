# CashKaro Connect: frontend

Next.js (App Router), TypeScript, Tailwind v4.

| Route | Purpose |
|---|---|
| `/` | Landing page |
| `/calculator` | Revenue calculator with a forwardable summary |
| `/demo` | Clickable user journey with partner events |
| `/get-access` | Sandbox request or request for a call |
| `/pitch` | Printable one-page brief |
| `/docs` | Integration preview |
| `/sandbox` | Partner sandbox console: sign in, setup, test, events, dashboard |
| `/try?partner=KEY` | Hosted test journey with live card matching |

```bash
cp .env.example .env.local
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```
