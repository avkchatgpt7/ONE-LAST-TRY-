# JARVIS // OPERATION KURUKSHETRA

A 45-day, eight-subject medical exam campaign with a Stark Industries × Kurukshetra command-centre identity.

## Campaign calendar
- Day 1: 26 December 2026. Day 45: 8 February 2027.
- Anatomy, Internal Organs & Histology, Neuroanatomy: Days 1–46.
- Microbiology: Days 1–21. Bulgarian: Days 1–11. Social Medicine: Days 1–13.
- Medical Statistics: Days 12–28. Medical Ethics: Days 22–34.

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

The new campaign uses a separate local-save key. Previous campaign completion ticks are not mapped onto different syllabus tasks; legacy records remain separate.

See `DEPLOY-NEXT-STEPS.md` for the Mac/GitHub Desktop workflow that deploys through a preview branch before production.
