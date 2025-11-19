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

  if (request.method !== 'GET') {
    return;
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
      console.warn(
        `Updated UTM params. Redirecting to ${urlWithUtmParams.toString()} from '${request.nextUrl.toString()}`
      );
      return NextResponse.redirect(urlWithUtmParams);
    }
  } else if (
    request.nextUrl.pathname.startsWith('/admin') ||
    request.nextUrl.pathname.startsWith('/settings') ||
    request.nextUrl.pathname.startsWith('/report/') ||
    request.nextUrl.pathname.startsWith('/board/') ||
    request.nextUrl.pathname.startsWith('/research') ||
    request.nextUrl.pathname === '/'
  ) {
    if (!request.cookies.has(userIdCookieName)) {
      if (request.nextUrl.pathname.startsWith('/report/')) {
        return NextResponse.redirect(
          new URL(request.nextUrl.pathname.replace('/report/', '/'), request.url)
        );
      }

      const loginUrl = new URL('/login', request.url);
      // Add ?${URL_FROM_PARAM}=/incoming-url to the /login URL
      loginUrl.searchParams.set(URL_FROM_PARAM, request.nextUrl.pathname);

      // eslint-disable-next-line no-console
      console.warn(
        `Not signed up yet. Redirecting to ${loginUrl.toString()} from '${request.nextUrl.toString()}'`
      );
      return NextResponse.redirect(loginUrl);
    }
  }

  return response;
}

export const config = {
  matcher: [
    // Match all request paths except for the ones starting with:
    '/((?!api|_next|favicon|manifest|sitemap|robots|logout|connect-callback|oauth-callback|.well-known|.*\\.(?:ico|png|jpg|jpeg|svg|webp|gif|js|xml)).*)'
  ]
};
