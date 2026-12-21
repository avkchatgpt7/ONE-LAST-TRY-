# JARVIS // OPERATION KURUKSHETRA — campaign audit

- Campaign: 50 days, 21 Dec 2026–8 Feb 2027.
- Core subjects (Days 1–50): Anatomy, Internal Organs & Histology, Neuroanatomy.
- Microbiology Days 1–25; Bulgarian Days 1–15; Social Medicine Days 1–17.
- Medical Statistics Days 16–32; Medical Ethics Days 26–38.
- Main theory, practical/dissection, lab, slide, recall, MCQ, calculation, mock and review headings are independent quests where the source plan identifies them. Supporting detail is nested under MORE INFO.
- Total quest count is computed from the JSON catalogue at runtime; source plan day content remains in `src/data/kurukshetraPlan.json`.
- Save version is isolated from the 11-day Gotham task IDs. Old task completion ticks are not blindly mapped to new tasks; user notes and historical records are retained.
- Supabase table/schema remains compatible with the existing save client. Cloudflare Pages build: `npm ci && npm run build`; output: `dist`.

## Verification status
- Campaign data and window audit: passed.
- Static TypeScript / Vite production build: not yet verified in this environment because `npm ci` timed out while retrieving dependencies.
- Production deployment: not performed.
