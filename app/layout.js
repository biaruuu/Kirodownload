import '@fontsource-variable/dm-sans';
import './globals.css';

const description = 'Kiro is an anime streaming app for Android: sub and dub, offline downloads, watch parties and more. Free, with no ads.';

export const metadata = {
  metadataBase: new URL('https://kirodownload.vercel.app'),
  title: 'Kiro: anime for Android',
  description,
  openGraph: { title: 'Kiro: anime for Android', description, type: 'website' },
};

export const viewport = { themeColor: '#000000', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
