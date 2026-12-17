# One Last Try — Gotham Protocol

A Batman-themed, six-subject study campaign with **13 days**, from **18–30 December 2026**.

## Campaign structure
- Day 1: 18 December 2026. Day 13: 30 December 2026.
- Subjects: Anatomy, Bulgarian, Internal Organs & Histology, Microbiology, Neuroanatomy and Social Medicine.
- The task catalogue is being rebuilt against the uploaded 13-day source plan. The existing Gotham interface and study mechanics are retained.

## Run locally
```sh
npm ci
npm run dev
npx tsc --noEmit
npm run build
```

## Hosting
Cloudflare Pages build command: `npm ci && npm run build`; output directory: `dist/`. A GitHub update alone does not mean the live site has been deployed.
