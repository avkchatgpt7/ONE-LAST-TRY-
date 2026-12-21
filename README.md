# JARVIS // OPERATION KURUKSHETRA

A 50-day, eight-subject medical exam campaign with a Stark Industries × Kurukshetra command-centre identity.

## Campaign calendar
- Day 1: 21 December 2026. Day 50: 8 February 2027.
- Anatomy, Internal Organs & Histology, Neuroanatomy: Days 1–50.
- Microbiology: Days 1–25. Bulgarian: Days 1–15. Social Medicine: Days 1–17.
- Medical Statistics: Days 16–32. Medical Ethics: Days 26–38.

## Stack and free-tier deployment
- React + Vite; GitHub for source control; Cloudflare Pages for hosting; Supabase for authenticated cross-device saves.
- Cloudflare Pages build command: `npm ci && npm run build`; output directory: `dist`.
- Supabase public build variables: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Never expose a service-role key.

## Run locally
```sh
npm ci
npm run dev
npx tsc --noEmit
npm run build
```

The new campaign uses a separate local-save key. Legacy Gotham completion ticks are not mapped onto different syllabus tasks; old notes and records are retained as history.

See `DEPLOY-NEXT-STEPS.md` for the Mac/GitHub Desktop workflow that deploys through a preview branch before production.
