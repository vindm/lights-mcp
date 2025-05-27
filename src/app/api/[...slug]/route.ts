import { serverFetch } from '#/src/libs/api/serverFetch';

export const dynamic = 'force-dynamic'; // no caching
export const runtime = 'nodejs';

async function handler(request: Request): Promise<Response> {
  // Forward the request and return the response
  return serverFetch(request, { pure: true });
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
