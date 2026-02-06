import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Allow access to public pages without authentication
  if (
    request.nextUrl.pathname.startsWith('/login') ||
    request.nextUrl.pathname.startsWith('/signup') ||
    request.nextUrl.pathname === '/' ||  // Allow root path (landing page)
    request.nextUrl.pathname === ''     // Also check for empty pathname (root)
  ) {
    return NextResponse.next();
  }

  // For API routes, we'll let the backend handle authentication
  if (request.nextUrl.pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  // For frontend routes, we'll rely on client-side authentication
  // The dashboard layout will handle the redirect if not authenticated
  return NextResponse.next();
}

// Apply middleware to all routes except static assets and API routes
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes, except auth which is handled by Better Auth)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public auth pages (login, signup)
     */
    {
      source: '/((?!api/auth|_next/static|_next/image|favicon.ico|login|signup).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' }
      ]
    }
  ]
};