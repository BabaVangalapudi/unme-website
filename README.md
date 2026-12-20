# UnME Promotional Website

Next.js (App Router + TypeScript) promotional website for **UnME** — private, invite-only, end-to-end encrypted Android chat. Ready for one-click deployment on Vercel.

## Project structure
- `src/app/` — Next.js App Router (`layout.tsx`, `page.tsx`, `globals.css`, `icon.svg`)
- `src/components/` — Modular client components (`SiteHeader`, `ScreenshotCarousel`, `EncryptionDemo`, `VanishPreview`, `LegalModal`, `UnmeLanding`)
- `src/data/content.ts` — Screenshot list, FAQs, legal text, invite sample, and APK download URL
- `public/assets/` — App fonts, avatars, favicon, and real Android screenshots

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm run start
```

## Updating the APK download link
Open `src/data/content.ts` and update `DOWNLOAD_APK_URL` with your GitHub Release APK link (e.g. `https://github.com/BabaVangalapudi/<repo>/releases/latest/download/UnME-test.apk`).

## Deploy to Vercel
1. Push this repo to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Vercel automatically detects **Next.js** — keep the default build settings and click **Deploy**.
