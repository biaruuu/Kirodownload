import Site from '@/components/site';
import { getRelease } from '@/lib/release';

// Rebuilt in the background every 10 minutes so the version stays current.
export const revalidate = 600;

export default async function Page() {
  const { version, size, url } = await getRelease();
  // Only these three reach the browser. The file's address never does.
  return <Site version={version} size={size} ready={Boolean(url)} />;
}
