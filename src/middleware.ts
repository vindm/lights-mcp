import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { generateUserSid, getUserData, userSidCookieName } from '#/src/api/session/user';

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // session cookie
  if (!request.cookies.get(userSidCookieName)?.value) {
    response.cookies.set(userSidCookieName, generateUserSid(), { path: '/' });
  }

  // auth pages
  if (
    request.nextUrl.pathname.startsWith('/login') ||
    request.nextUrl.pathname.startsWith('/signup')
  ) {
    try {
      const data = await getUserData();

      if (data?.userId) {
        return NextResponse.redirect(new URL('/', request.url));
      }
    } catch (e) {
      /* empty */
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
      return NextResponse.redirect(urlWithUtmParams);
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
    '/((?!api|logout|_next/static|_next/image|__nextjs_original-stack-frame|favicon.ico|connect-callback|.well-known).*)'
  ]
};
