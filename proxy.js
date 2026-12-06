import { NextResponse } from 'next/server';
import { getAllWorkProjects } from '@/src/lib/content';

const knownWorkPaths = new Set(
  getAllWorkProjects().map(project => project.normalizedPath)
);

// The project route streams behind a loading state, so a `notFound()` thrown
// while rendering an unknown slug arrives after the 200 status has been sent.
// Sending unknown slugs to the not-found route first keeps the 404 status and
// stops arbitrary URLs from being cached as pages.
export function proxy(request) {
  const pathname = request.nextUrl.pathname.replace(/\/+$/, '');

  if (knownWorkPaths.has(pathname)) {
    return NextResponse.next();
  }

  return NextResponse.rewrite(new URL('/_not-found/', request.url));
}

export const config = {
  // Project pages only: skip the index and anything with a file extension.
  matcher: ['/work/((?!.*\\.[a-zA-Z0-9]+$).+)'],
};
