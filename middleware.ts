import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Basic protected segment guard. Integrate NextAuth once configured.
export function middleware(req: NextRequest) {
  const protectedPath = req.nextUrl.pathname.startsWith('/(protected)');
  if (!protectedPath) return NextResponse.next();

  // TODO: integrate getToken/getServerSession
  const isAuthenticated = true; // placeholder. Replace with real auth check.
  if (!isAuthenticated) {
    const url = req.nextUrl.clone();
    url.pathname = '/(auth)/sign-in';
    url.searchParams.set('redirect', req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/(protected)/(.*)'
  ],
};
