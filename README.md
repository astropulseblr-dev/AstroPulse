# AstroPulse

Daily Horoscope & Kundali Match — frontend source.

- `site/` — static frontend, auto-deployed to Cloudflare Pages
  (https://astropulseblr.pages.dev) on every push to `main`
  via `.github/workflows/deploy-cloudflare.yml`.
- Backend APIs (`/api/backend`, `/api/generate-pdf`) stay on Vercel:
  https://astropulseblr.vercel.app — the frontend calls them cross-origin
  when served from `*.pages.dev`.
- Android APKs are published as GitHub Releases on this repo.
- Batch rule: test locally, push once per completed task. Never deploy per line edit.
