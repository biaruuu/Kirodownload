import { NextResponse } from 'next/server';
import { RELEASE } from '../../../lib/release';

// MediaFire shows its own page with the Download button, so visitors are sent there.
export function GET() {
  return NextResponse.redirect(RELEASE.url, 302);
}
