# JARVIS // Operation Kurukshetra — cross-device cloud synchronisation

## What it does
- Uses Supabase Auth and a private Postgres row per account.
- Syncs quest completion, recall gates, field notes, current campaign day, focus time, streak records and settings.
- Checks for remote changes every 12 seconds and uploads local changes after a short debounce.
- Keeps localStorage enabled as an offline fallback.
- The 50-day campaign has a new save version and stable task IDs. Old Gotham checkmarks are not applied to different quests; user notes and historical records are retained.

## One-time setup
1. Create a free Supabase project.
2. Run `supabase/schema.sql` in its SQL Editor. The existing `gotham_saves` table name is retained for compatibility with the deployed project.
3. Copy the Project URL and publishable/anon public key from Project Settings → API.
4. In Cloudflare Pages → Settings → Environment variables, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` for Production.
5. Trigger a new deployment after saving the variables.
6. On each device, open the same deployed site, choose cloud synchronisation, create/sign into the same account, and confirm email if requested.

Only the public/publishable anon key belongs in the browser app. Never add a Supabase service-role or secret key to frontend variables.

## Important
- Cloud sync is not active until the Supabase project and Cloudflare build variables are configured and a new build is deployed.
- Use the same account and deployed URL on all devices.
- This is periodic sync, not realtime; changes normally appear on another open device within about 12 seconds.
