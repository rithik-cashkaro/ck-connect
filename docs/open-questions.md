# Open questions before public launch

| # | Item | Where it appears | Owner |
|---|---|---|---|
| 1 | "You sign one agreement with us" and "no bank agreements": do issuer agreements allow sub-partner sourcing? | Home FAQ, pitch | Legal / partnerships |
| 2 | "Users enter details and consent in our journey; nothing needed from partner systems" | Home FAQ, pitch | Legal |
| 3 | Issuer list shown is Great.cards catalogue coverage, not confirmed sourcing partners | Home, `lib/site.ts` | Partnerships |
| 4 | "20 banks, 150+ cards" is the great.cards homepage figure; the catalogue API returned 258 cards on 3 Dec 2026. Pick one figure | Home stats, pitch | Product |
| 5 | Calculator presets and the ₹800 illustrative earning per card | Calculator, demo | Business |
| 6 | "A named contact during pilot" and "our team answers every application query" are service commitments | Home | Business |
| 7 | Official logo, favicon and social share image | Header, `app/icon.svg` | Brand |
| 8 | Privacy policy and terms pages; consent wording on the lead form | Footer, form | Legal |
| 9 | Final domain and the widget script URL | Hero snippet, docs | Engineering |
| 10 | bankkaro.com showed no public partner or volume figures to cite | n/a | Product |
| 11 | Supabase Auth site URL is still `http://localhost:3000`; sign-in links only return correctly on a local run until the site is deployed and the URL is changed in the Supabase dashboard | Sandbox sign-in | Engineering |
| 12 | Sign-in emails use Supabase's built-in sender, which is rate-limited and unbranded. Needs a sender on a CashKaro domain | Sandbox sign-in | Engineering |
| 13 | Edge functions allow any origin. Restrict to the site origin once the domain is final | Backend | Engineering |
| 14 | `widget.js` is not built; the console shows the snippet as a preview. The hosted link is the working integration | Sandbox setup | Engineering |
| 15 | Is the Great.cards MCP endpoint approved for use by external sandbox users, and what are its rate limits? | `journey` function | Product |
| 16 | Free Supabase plan pauses inactive projects after a period without use; move to a paid plan before partners rely on it | Backend | Engineering |
