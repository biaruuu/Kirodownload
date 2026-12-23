# Kiro download site

The public page for Kiro, an anime app for Android: what it
does, screenshots, how to install, and a download button that always points at the newest release.

Built with **Next.js** (App Router), **Tailwind CSS**, **shadcn/ui** components and **Lucide** icons.
The look follows the app: black, Kiro blue, DM Sans and the winking cat.

## How the download button works

`lib/release.js` asks GitHub for the latest release on the server and caches it for 10 minutes.
`/api/download` counts the download and streams the APK itself, so the file's address is never sent to
the browser. Only the version and size are passed to the page.

## Live download count

`/api/download` adds 1 to `stats/downloads.total` in Firestore (the same one person tapping again within
10 minutes counts once, crawlers never count). The page reads `/api/count` every 4 seconds, so the number
moves while people watch it. Set this in Vercel (Project settings > Environment variables):

- `FIREBASE_SERVICE_ACCOUNT`: the Firebase service account JSON (Firebase console > Project settings >
  Service accounts > Generate new private key), pasted as is or base64 encoded.

Nothing else is needed and the Firestore rules stay closed: only the server reads and writes the count.
Without the variable the site works and simply hides the counter.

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
- Screenshots: `public/screens/` and the `SCREENS` list.
- "What's new" comes from the latest release notes; see `whatsNew` in `lib/release.js`.
- Colours: `app/globals.css`.
- UI components: `components/ui/`.
