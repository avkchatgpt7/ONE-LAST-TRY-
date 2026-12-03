# One Last Try — Gotham Protocol

A Batman-themed, six-subject study campaign with 25 levels, covering **3–27 December 2026**. The original Gotham Protocol interface, art direction, animation, audio, XP, ranks, focus tools, PWA support and study mechanics are retained.

## Campaign structure
- **Part 1:** Levels 1–10, 3–12 December 2026.
- **Part 2:** Levels 11–25, 13–27 December 2026. Part 2 is locked until every Part 1 task is completed.
- **Subjects:** Anatomy, Bulgarian, Internal Organs & Histology, Microbiology, Neuroanatomy and Social Medicine.
- **Atomic task catalogue:** 1,571 independently checkable tasks extracted into stable IDs from the uploaded `One Last Try .docx`. Tasks are not merged into broad subject/day checkboxes.

## Run locally
```sh
npm ci
npm run dev
npx tsc --noEmit
npm run build
```

## Hosting and version control
- **GitHub** is the source repository and runs the included build workflow on pushes and pull requests.
- **Cloudflare Pages Free** is the recommended host. Connect the GitHub repo, build with `npm ci && npm run build`, and publish `dist/`. See `CLOUDFLARE-PAGES-DEPLOY.md`.
- **Vercel Hobby** is an alternative for personal, non-commercial use.
- Netlify is not used.

## Supabase cross-device sync
The app keeps local saves and includes Supabase Auth + a private Postgres row per account. Run `supabase/schema.sql`, then set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Cloudflare Pages. Sign in with the same account on iPhone, iPad and MacBook. Sync is periodic (about every 12 seconds), not instant realtime. It is not active until a real Supabase project is configured and tested. Never expose a service-role key. See `CLOUD-BACKUP-SETUP.md`.

## Important verification note
The source bundle is prepared for GitHub + Cloudflare Pages + Supabase. A live repository, hosted URL and cross-device sync cannot be claimed until the user's GitHub and Supabase accounts are connected and the deployment is tested.
