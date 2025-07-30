'use server';
import { config } from '#/src/config';
import { getApiRequestHeaders } from '#/src/libs/api/serverFetch';

async function handler(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const apiUrl = config.adgenApiUrl + url.pathname.replace(/^\/api/, '') + url.search;

  const headers = await getApiRequestHeaders({
    headers: new Headers(request.headers),
    withCognitoToken: true,
    withUserSub: apiUrl.includes('localhost') || apiUrl.includes('127.0.0.1')
  });

  const apiRequest = new Request(apiUrl, {
    method: request.method,
    headers: headers,
    body: request.body,
    duplex: 'half'
  });

  return fetch(apiRequest, { cache: 'no-store', redirect: 'follow' });
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
