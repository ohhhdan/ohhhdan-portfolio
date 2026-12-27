import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';
import { readCmsSecretRaw } from '@/lib/admin-env-read';
import { CMS_COOKIE } from '@/lib/cms-session';

function getSecret() {
  const s = readCmsSecretRaw();
  if (!s || s.length < 16) return null;
  return new TextEncoder().encode(s);
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const response = NextResponse.next();

  const isLearn = pathname.startsWith('/learn/');
  const isScormApi = pathname.startsWith('/api/scorm/');
  const isPortfolioSample = pathname.startsWith('/portfolio/');
  /** CMS needs the same script allowances as SCORM player: Next dev uses eval; client bundles need inline. */
  const isAdminUi = pathname.startsWith('/admin');

  const csp = isLearn || isScormApi
    ? [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: blob:",
        "media-src 'self' data: blob:",
        "font-src 'self' data:",
        "frame-src 'self'",
        "connect-src 'self'",
        "frame-ancestors 'self'",
      ].join('; ')
    : isPortfolioSample
      ? [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline'",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "img-src 'self' data: blob:",
          "font-src 'self' data: https://fonts.gstatic.com",
          "connect-src 'self' https://plane-sight.daniel-c-winter.workers.dev",
          "frame-ancestors 'self'",
        ].join('; ')
    : isAdminUi
      ? [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data: blob: https:",
          "font-src 'self' data:",
          "connect-src 'self'",
          "frame-src 'self' https:",
          "frame-ancestors 'none'",
        ].join('; ')
      : [
          "default-src 'self'",
          "script-src 'self'",
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data: blob: https:",
          "font-src 'self' data:",
          "frame-src 'self' https:",
          "connect-src 'self'",
          "frame-ancestors 'none'",
          "upgrade-insecure-requests",
        ].join('; ');

  response.headers.set('Content-Security-Policy', csp);
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', isLearn || isPortfolioSample ? 'SAMEORIGIN' : 'DENY');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');

  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
    const secret = getSecret();
    const token = request.cookies.get(CMS_COOKIE)?.value;
    if (!secret || !token) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
    try {
      await jwtVerify(token, secret);
    } catch {
      const res = NextResponse.redirect(new URL('/admin/login', request.url));
      res.cookies.delete(CMS_COOKIE);
      return res;
    }
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml)$).*)',
  ],
};
