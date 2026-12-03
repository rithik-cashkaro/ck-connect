# API contract (draft)

The frontend calls the backend only through `frontend/src/lib/api.ts`. Base URL comes from `NEXT_PUBLIC_API_BASE_URL`.

## Implemented in the frontend client

### `POST /v1/leads`
Creates a sandbox request or a request for a call.

| Field | Type | Required | Notes |
|---|---|---|---|
| `intent` | `"sandbox"` \| `"talk"` | yes | |
| `name` | string | yes | |
| `workEmail` | string | yes | Free mail domains rejected client-side; re-validate server-side |
| `company` | string | yes | |
| `role` | string | yes | |
| `appCategory` | string | yes | |
| `monthlyUsers` | string | yes | Band label |
| `message` | string | no | |
| `estimate` | `{ mau: number, monthly: number }` | no | Calculator snapshot, only if the visitor ticks the box |

Response: `2xx` on success. Any other status shows a generic error.

Server-side requirements: rate limiting, spam protection, CORS limited to the site origin, and storage that meets the privacy notice.

## Planned (shown on the docs preview page, not yet called)

| Endpoint | Purpose |
|---|---|
| `POST /v1/match` | Cards that fit a user's profile |
| `POST /v1/applications` | Start an application |
| `GET /v1/applications/{id}` | Status |
| `GET /v1/reports/placements` | Performance by placement |

Webhook events: `offer.clicked`, `match.completed`, `application.started`, `application.verified`, `application.approved`, `application.declined`, `payout.recorded`, `card.dispatched`. Payloads carry an application reference, never personal data.
