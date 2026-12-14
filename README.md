# nqf.edu.ly

Bilingual (Arabic/English) website for the National Framework for Educational and Training Qualifications in Libya.

- `index.html` – the site. All text lives in `content/site.json`.
- `admin/` – control panel at `/admin` (Decap CMS). Sign in with GitHub, edit, press Publish; Vercel redeploys in about a minute.
- `api/` – GitHub sign-in helper for the control panel. Needs `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` set in Vercel.
