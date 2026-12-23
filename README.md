# Kiro download site

The public page for Kiro, an anime app for Android: what it
does, screenshots, how to install, and a download button that always points at the newest release.

Built with **Next.js** (App Router), **Tailwind CSS**, **shadcn/ui** components and **Lucide** icons.
The look follows the app: black, Kiro blue, DM Sans and the winking cat.

## How the download button works

`/api/download` sends the visitor to the APK on MediaFire. To publish a new version, upload the APK and
change the link, version, size, date and notes in `lib/release.js`.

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
- Download link, version and "What's new": `lib/release.js`.
- Colours: `app/globals.css`.
- UI components: `components/ui/`.
