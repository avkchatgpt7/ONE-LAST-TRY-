# Gotham Protocol — cross-device cloud backup

## What it does
- Uses Supabase Auth and a private Postgres row per account.
- Syncs quest completion, recall gates, field notes, current campaign day, focus time, streak records and settings.
- Checks for remote changes every 12 seconds and uploads local changes after a short debounce.
- Keeps localStorage enabled as an offline fallback.
- Same-version first sign-in merges existing local progress with the cloud save. During the atomic-campaign v3 transition, only unambiguous syllabus-reference checkmarks migrate; old positional checkmarks are not copied onto different tasks. Historical score records and notes are retained. A campaign reset is treated as a new campaign rather than resurrecting quests from the previous run.

## One-time setup
1. Create a Supabase project.
2. Run `supabase/schema.sql` in its SQL Editor.
3. Copy the Project URL and publishable/anon public key from Project Settings → API.
4. Add these Cloudflare Pages environment variables and redeploy:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. On one device, open the deployed site, select **Enable cloud backup**, and create an account. Confirm the email if Supabase requires it, then sign in.
6. Sign in using the same account on each other device.

Only the public/publishable anon key belongs in the frontend. Never add a Supabase service-role or secret key to frontend build variables for this client app.

## Important
- Cloud backup is not active in the source ZIP until the Supabase project is configured and the site is redeployed.
- Use the same account and the same deployed site on all devices.
- Local progress is retained on each device. The first sync merges it with the cloud save. If two devices are used offline simultaneously, their progress is merged when they reconnect; if both edit the exact same note, the first copy is retained.
- This is a lightweight periodic sync, not instant realtime. Updates normally appear on another open device within about 12 seconds.
