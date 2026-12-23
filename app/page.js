import Site from '@/components/site';
import { getPosters } from '@/lib/posters';
import { RELEASE } from '@/lib/release';

// Rebuilt in the background once a day so the banner's posters stay current.
export const revalidate = 86400;

export default async function Page() {
  const { version, size, url, date, notes } = RELEASE;
  const posters = await getPosters();
  const updated = date
    ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'Asia/Manila' }).format(new Date(date))
    : null;
  return <Site version={version} size={size} updated={updated} notes={notes} posters={posters} ready={Boolean(url)} />;
}
