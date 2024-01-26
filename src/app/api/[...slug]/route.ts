import { fetchApi } from '#/src/api/fetchApi';

export const dynamic = 'force-dynamic'; // no caching

async function handler(request: Request): Promise<Response> {
  // Forward the request and return the response
  return fetchApi(request);
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
