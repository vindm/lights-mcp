import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { URL_FROM_PARAM, sessionIdCookieName, userIdCookieName } from '#/src/libs/session/consts';

import { generateSessionId } from '#/src/libs/session/sessionId';

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // session cookie
  if (!request.cookies.get(sessionIdCookieName)?.value) {
    // eslint-disable-next-line no-console
    console.log('No session cookie. Setting one...');
    response.cookies.set(sessionIdCookieName, generateSessionId(), { path: '/' });
  }

  // auth pages
  if (
    request.nextUrl.pathname.startsWith('/login') ||
    request.nextUrl.pathname.startsWith('/signup')
  ) {
    if (request.cookies.has(userIdCookieName)) {
      // eslint-disable-next-line no-console
      console.warn(`Already signed up. Redirecting to ${'/'}`);
      return NextResponse.redirect(new URL('/', request.url));
    }

    const utmCookies = request.cookies.getAll().filter((cookie) => cookie.name.startsWith('utm_'));
    const urlWithUtmParams = request.nextUrl.clone();

    for (const { name, value } of utmCookies) {
      if (!urlWithUtmParams.searchParams.has(name)) {
        urlWithUtmParams.searchParams.set(name, encodeURIComponent(value));
      }
    }

    request.nextUrl.searchParams.forEach((value, key) => {
      if (key.startsWith('utm_') && !request.cookies.get(key)?.value) {
        response.cookies.set(key, value);
      }
    });

    if (urlWithUtmParams.toString() !== request.nextUrl.toString()) {
      // eslint-disable-next-line no-console
      console.warn('redirecting to', urlWithUtmParams.toString());
      return NextResponse.redirect(urlWithUtmParams);
    }
  } else if (
    request.nextUrl.pathname.startsWith('/admin') ||
    request.nextUrl.pathname.startsWith('/settings') ||
    request.nextUrl.pathname.startsWith('/report/') ||
    request.nextUrl.pathname.startsWith('/board/') ||
    request.nextUrl.pathname === '/'
  ) {
    if (!request.cookies.has(userIdCookieName)) {
      const loginUrl = new URL('/login', request.url);
      // Add ?${URL_FROM_PARAM}=/incoming-url to the /login URL
      loginUrl.searchParams.set(URL_FROM_PARAM, request.nextUrl.pathname);

      // eslint-disable-next-line no-console
      console.warn(`Not signed up yet. Redirecting to ${'/login'}`);
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - __nextjs_original-stack-frame (?)
     * - favicon.ico (favicon file)
     * - connect-callback (OAuth callback routes)
     */
    '/((?!api|logout|_next/static|_next/image|__nextjs_original-stack-frame|favicon|manifest|connect-callback|oauth-callback|.well-known).*)'
  ]
};
