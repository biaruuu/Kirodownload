import Site from '@/components/site';
import { getRelease } from '@/lib/release';

// Rebuilt in the background every 10 minutes so the version stays current.
export const revalidate = 600;

export default async function Page() {
  const { version, size, url, date, notes } = await getRelease();
  const updated = date
    ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'Asia/Manila' }).format(new Date(date))
    : null;
  // The file's address is left out on purpose: whatever is passed here reaches the browser.
  return <Site version={version} size={size} updated={updated} notes={notes} ready={Boolean(url)} />;
}
