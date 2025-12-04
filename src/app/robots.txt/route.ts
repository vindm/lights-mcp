import { NextRequest } from 'next/server';

export function GET(request: NextRequest) {
  const host = request.headers.get('host') || '';

  const isSupersideDomain = host.includes('superside.com');

  return new Response(
    `User-agent: *
Disallow: /
${
  !isSupersideDomain
    ? `Allow: /signup
Allow: /login

Sitemap: https://www.superads.ai/sitemap.xml`
    : ''
}`,
    {
      headers: {
        'Content-Type': 'text/plain'
      }
    }
  );
}
