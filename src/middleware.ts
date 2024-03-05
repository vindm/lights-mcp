import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  if (
    request.nextUrl.pathname.startsWith('/login') ||
    request.nextUrl.pathname.startsWith('/signup')
  ) {
    const fromParam = request.nextUrl.searchParams.get('utm_from');
    const fromCookie = request.cookies.get('utm_from')?.value;

    if (fromParam && !fromCookie) {
      const response = NextResponse.next();
      response.cookies.set('utm_from', fromParam);

      return response;
    } else if (!fromParam && fromCookie) {
      const newUrl = request.nextUrl.clone();
      newUrl.searchParams.set('utm_from', encodeURIComponent(fromCookie));

      return NextResponse.rewrite(newUrl);
    }
  }

  return NextResponse.next();
}
