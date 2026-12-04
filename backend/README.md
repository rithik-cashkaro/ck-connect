# Backend

Supabase project `ck-connect` (ref `gaiwdgbpmnuumubaqlrw`, region ap-south-1, free plan). Kept separate from the frontend.

| Piece | Where | Notes |
|---|---|---|
| Schema, security rules, RPCs | `supabase/migrations/` | Applied in order |
| `leads` function | `supabase/functions/leads/` | Public. Validates, rejects free mail, stores a lead |
| `journey` function | `supabase/functions/journey/` | Public, sandbox only. Config, offer, match, apply, status, keyed by a sandbox partner key |
| Great.cards client | `supabase/functions/_shared/greatcards.ts` | Calls the Great.cards MCP server for live eligibility |

## Data model

| Table | Holds | Client access |
|---|---|---|
| `leads` | Contact requests from the site | None. Service role only |
| `partners` | One sandbox account per signed-in user | Owner reads; owner updates placement, brand, integration level |
| `sandbox_applications` | Test applications | Owner reads; writes through RPCs |
| `sandbox_events` | Test events | Owner reads; writes through RPCs and the `journey` function |

A partner row can only be created by a signed-in user whose email is not a free mail domain (enforced in the insert policy).

## Deploy

```bash
supabase link --project-ref gaiwdgbpmnuumubaqlrw
supabase db push
supabase functions deploy leads --no-verify-jwt
supabase functions deploy journey --no-verify-jwt
```

## Known, intentional linter notices

- `sandbox_*` functions are SECURITY DEFINER and callable by signed-in users. Each resolves the caller's own partner from `auth.uid()`.
- `leads` has row-level security with no policies, so no client can read or write it.
