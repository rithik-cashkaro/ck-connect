# Deploying the frontend

The frontend is a standard Next.js app in `frontend/`. No environment variables are required: the public Supabase values are in `frontend/.env.production`.

## Vercel (about three minutes)

1. Sign in at vercel.com with the GitHub account that owns this repository.
2. Add a new project and import `rithik-cashkaro/ck-connect`.
3. Set **Root Directory** to `frontend`. Leave everything else as detected.
4. Deploy. Vercel gives you an address such as `https://ck-connect.vercel.app`.

## One setting in Supabase (required for sign-in)

Sign-in emails send people back to the address configured in Supabase. Until this is changed they return to `http://localhost:3000`.

1. Open the `ck-connect` project in the Supabase dashboard.
2. Authentication, then URL Configuration.
3. Set **Site URL** to the deployed address, and add `<deployed address>/**` under Redirect URLs.

## After deploying

- Set `NEXT_PUBLIC_SITE_URL` in the host's settings to the deployed address (used for the sitemap and link previews).
- Sandbox sign-in page: `<deployed address>/sandbox`.
