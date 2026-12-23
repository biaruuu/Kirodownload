# Kiro download site

The public page for Kiro, an anime app for Android: what it
does, screenshots, how to install, and a download button that always points at the newest release.

Built with **Next.js** (App Router), **Tailwind CSS**, **shadcn/ui** components and **Lucide** icons.
The look follows the app: black, Kiro blue, DM Sans and the winking cat.

## How the download button works

`lib/release.js` asks GitHub for the latest release on the server and caches it for 10 minutes.
`/api/download` streams the APK itself, so the file's address is never sent to
the browser. Only the version and size are passed to the page.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Deploy on Vercel

Import this repository in Vercel. No settings are needed (framework: Next.js). Every push to
`main` redeploys it.

## Edit the content

- Features, install steps and questions: `components/site.jsx` (the lists at the top).
- Banner posters: `lib/posters.js` (Kiro's public catalog).
- Screenshots: `public/screens/` and the `SCREENS` list.
- "What's new" comes from the latest release notes; see `whatsNew` in `lib/release.js`.
- Colours: `app/globals.css`.
- UI components: `components/ui/`.
