# UnME Promotional Website

Standalone static promotional website for **UnME** (private, invite-only, end-to-end encrypted Android chat). No build step or framework required.

## Folder location
Created outside the `chatapp` repository at:
`c:\Users\Baba Vangalapudi\OneDrive\Desktop\unme-website`

## Adding your real mobile screenshots
Drop portrait PNG screenshots into `assets/screenshots/` using these filenames:
- `hero.png` — Hero showcase phone
- `screen-1.png` — Sign in & Create account
- `screen-2.png` — Chats inbox
- `screen-3.png` — Connect & Invite codes
- `screen-4.png` — Encrypted chat room
- `screen-5.png` — Settings & Themes

Until you add them, the website displays matching interactive UI mockups using the app's real fonts, theme colors, and avatars.

## Linking your APK download
Open `index.html`, find `id="download-apk-btn"`, and replace the `href` with your real GitHub Release APK link (e.g. `https://github.com/BabaVangalapudi/<repo>/releases/latest/download/UnME-test.apk`) or direct download URL.

## Preview locally
Open `index.html` directly in your browser, or run:
```powershell
npx --yes serve .
```

## Free hosting options
- **GitHub Pages** — push this folder to a separate public repo and enable Pages from `main`.
- **Netlify / Vercel / Cloudflare Pages** — drag-and-drop this folder or connect its GitHub repo (build command: none, output directory: `.`).
