import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { userSidCookieName, generateUserSid } from '#/src/api/session/user';

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // session cookie
  if (!request.cookies.get(userSidCookieName)?.value) {
    response.cookies.set(userSidCookieName, generateUserSid(), { path: '/' });
  }

  // utm_params for auth flow
  if (
    request.nextUrl.pathname.startsWith('/login') ||
    request.nextUrl.pathname.startsWith('/signup')
  ) {
    const fromParam = request.nextUrl.searchParams.get('utm_from');
    const fromCookie = request.cookies.get('utm_from')?.value;

    if (fromParam && !fromCookie) {
      response.cookies.set('utm_from', fromParam);
    } else if (!fromParam && fromCookie) {
      const newUrl = request.nextUrl.clone();
      newUrl.searchParams.set('utm_from', encodeURIComponent(fromCookie));

      return NextResponse.rewrite(newUrl);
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
     * - _next/image (image optimization files)
     * - __nextjs_original-stack-frame (?)
     * - favicon.ico (favicon file)
     * - connect-callback (OAuth callback routes)
     */
    '/((?!api|_next/static|_next/image|__nextjs_original-stack-frame|favicon.ico|connect-callback).*)'
  ]
};
