import { NextResponse } from 'next/server';
import { getRelease } from '../../../lib/release';

// Edge runtime: a large file on a slow phone takes minutes, longer than a normal function may run.
export const runtime = 'edge';
export const dynamic = 'force-dynamic';

export async function GET(request) {
  const release = await getRelease();
  // Stream the file instead of redirecting, so no repository URL is ever sent to the visitor.
  try {
    const upstream = release.url && (await fetch(release.url, { redirect: 'follow', cache: 'no-store' }));
    if (!upstream || !upstream.ok || !upstream.body) throw new Error('upstream');
    const headers = new Headers({
      'Content-Type': 'application/vnd.android.package-archive',
      'Content-Disposition': `attachment; filename="Kiro${release.version ? '-' + release.version : ''}.apk"`,
      'Cache-Control': 'no-store',
    });
    const length = upstream.headers.get('content-length');
    if (length) headers.set('Content-Length', length);
    return new Response(upstream.body, { status: 200, headers });
  } catch (e) {
    return NextResponse.redirect(new URL('/', request.url), 302);
  }
}
