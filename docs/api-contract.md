# API contract

The frontend calls the backend only through `frontend/src/lib/api.ts`. The backend is Supabase; configuration comes from `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.

## Live

### `POST /functions/v1/leads`
Creates a sandbox request or a request for a call. Public.

| Field | Type | Required | Notes |
|---|---|---|---|
| `intent` | `"sandbox"` \| `"talk"` | yes | |
| `name` | string | yes | |
| `workEmail` | string | yes | Free mail domains rejected on client and server |
| `company` | string | yes | |
| `role`, `appCategory`, `monthlyUsers`, `message` | string | no | |
| `estimate` | `{ mau: number, monthly: number }` | no | Calculator snapshot, only if the visitor ticks the box |
| `website` | string | no | Honeypot; must be empty |

Responses: `201` saved, `422` validation, `429` more than 5 requests per email per hour.

### `POST /functions/v1/journey`
Sandbox hosted journey. Public; every call carries `partnerKey` (`pk_test_...`) and an `action`.

| Action | Extra fields | Returns |
|---|---|---|
| `config` | none | `company`, `brandColor`, `placement` |
| `offer` | none | Logs `offer.clicked` |
| `match` | `pincode`, `monthlyIncome`, `employment` | Top 3 eligible cards from Great.cards and `eligibleCount`. Inputs are not stored |
| `apply` | `cardAlias`, `cardName` | Creates a test application; returns `reference`, `stage` |
| `status` | `reference` | `stage` (1 to 4), `declined` |

Limits per sandbox: 200 applications, 5,000 events.

### Sandbox console (signed-in, via Supabase client)

| Call | Purpose |
|---|---|
| `auth.signInWithOtp` | Email sign-in link |
| `partners` select / insert / update | Account, placement, brand colour |
| `sandbox_applications`, `sandbox_events` select | Read own test data |
| `rpc sandbox_start_application(p_card_alias, p_card_name)` | Start a test application |
| `rpc sandbox_advance_application(p_reference, p_decline)` | Simulate the next bank step, or a decline |
| `rpc sandbox_reset()` | Delete own test data |

## Planned for production (shown on the docs preview page)

| Endpoint | Purpose |
|---|---|
| `POST /v1/match` | Cards that fit a user's profile |
| `POST /v1/applications` | Start a real application |
| `GET /v1/applications/{id}` | Status |
| `GET /v1/reports/placements` | Performance by placement |

Webhook events: `offer.clicked`, `match.completed`, `application.started`, `application.verified`, `application.approved`, `application.declined`, `payout.recorded`, `card.dispatched`. Payloads carry an application reference, never personal data.
