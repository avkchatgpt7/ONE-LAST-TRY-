# Deploy JARVIS safely (Mac, no Terminal required)

## 1. Download and extract
Download `JARVIS-Operation-Kurukshetra-Integrated.zip` and extract it. The folder inside is the complete updated project. Do not upload the ZIP file itself.

## 2. Clone the existing GitHub repository with GitHub Desktop
1. Open GitHub Desktop and sign in to the GitHub account that owns `avkchatgpt7/ONE-LAST-TRY-`.
2. Choose **File → Clone repository… → GitHub.com**.
3. Select `avkchatgpt7/ONE-LAST-TRY-` and choose a local folder. Clone it.
4. Choose **Branch → New branch…** and name it `jarvis-kurukshetra-50-day`.
5. In Finder, open the extracted JARVIS project and select all its contents (including `src`, `public`, `supabase`, `package.json`, and `index.html`).
6. Copy those contents into the cloned repository folder. Choose **Replace** when macOS asks about matching files. Do not copy the outer enclosing folder into the repository.
7. Return to GitHub Desktop. Review the changed-file list. Commit with the summary `Integrate JARVIS Operation Kurukshetra 50-day campaign`, then choose **Push origin**.

This pushes only the new branch. It does not change the production `main` branch.

## 3. Check the Cloudflare preview
The existing Cloudflare Pages project should build the branch as a Preview deployment. Its build settings should be:
- Build command: `npm ci && npm run build`
- Build output directory: `dist`

Open the Preview deployment and check the eight subject dossiers, 50-day calendar, task details, Krishna's Counsel, and mobile layout. Do not merge to `main` until the preview is accepted. Merging the branch into `main` is what updates the production website.

## 4. Supabase
The existing app retains the current `gotham_saves` table and auth session for compatibility. If the existing Supabase table and Cloudflare variables are already configured, do not run the schema again or change them. If configuration is missing, use `CLOUD-BACKUP-SETUP.md` and only add the public `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` values. Never expose a service-role key.

## Important save migration
The new campaign uses a new save version and stable task IDs. Old Gotham task checkmarks are deliberately not assigned to unrelated new quests. Existing notes and historical records are retained as archive data. The live production app remains unchanged until the reviewed branch is merged into `main`.
