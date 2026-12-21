# Deploy JARVIS // Operation Kurukshetra to Cloudflare Pages

1. Keep the existing GitHub repository and Cloudflare Pages project.
2. Commit the reviewed campaign update to the intended branch only after the local build passes.
3. Cloudflare Pages build command: `npm ci && npm run build`.
4. Build output directory: `dist`.
5. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as Cloudflare Pages environment variables for Production (and Preview if desired). Use only the public/publishable anon key.
6. Run `supabase/schema.sql` once in the Supabase SQL Editor.
7. Redeploy after setting environment variables.
8. On each device, open the same deployed URL and sign into the same Supabase account.

Do not overwrite production until a successful local build and preview have been verified.
