# Deploy One Last Try with Cloudflare Pages (Free)

## 1. Push to GitHub
Create a new GitHub repository named `one-last-try`, then push this project to its `main` branch. Keep `.env` files out of Git.

## 2. Create the Cloudflare Pages project
1. In Cloudflare Dashboard, open **Workers & Pages → Create → Pages → Connect to Git**.
2. Select the `one-last-try` repository.
3. Framework preset: **Vite**.
4. Build command: `npm ci && npm run build`.
5. Build output directory: `dist`.
6. Deploy. The included `public/_redirects` keeps SPA routes working.

Cloudflare Pages Free currently allows 500 builds per month, one concurrent build, and a 20-minute build timeout. Static asset requests are free and unlimited. See the official [Pages limits](https://developers.cloudflare.com/pages/platform/limits/) and [Pages overview](https://developers.cloudflare.com/pages/).

## 3. Connect Supabase
1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL Editor.
3. In Cloudflare Pages → Settings → Environment variables, add:
   - `VITE_SUPABASE_URL` = your project URL
   - `VITE_SUPABASE_ANON_KEY` = your publishable/anon public key
4. Trigger a new deployment.
5. Open the deployed site, choose **Cloud backup**, create an account, and use the same account on iPhone, iPad and MacBook.

Never put a Supabase service-role/secret key in frontend variables or Git. Cross-device sync is not active until this configuration is completed and tested.

## Alternative: Vercel
Vercel Hobby is free for personal, non-commercial projects. Import the same GitHub repository, use `npm run build`, output `dist`, and add the same two public Supabase variables. Its Hobby plan is restricted to personal/non-commercial use; check the current [plan terms](https://vercel.com/docs/plans/hobby).
