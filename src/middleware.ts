
import { NextResponse, type NextRequest } from 'next/server';

const AUTH_COOKIE_NAME = 'suporte-agil-auth';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const cookie = request.cookies.get(AUTH_COOKIE_NAME);

  // If trying to access admin pages without a cookie, redirect to login
  if (pathname.startsWith('/admin') && !cookie) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If logged in and trying to access login page, redirect to admin
  if (pathname === '/login' && cookie) {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/login'],
};
