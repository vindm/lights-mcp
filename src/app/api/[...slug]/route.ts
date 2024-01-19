//export const runtime = 'edge'; // 'nodejs' is the default

import { runWithAmplifyServerContext } from '#/src/utils/amplifyServerUtils';
import { cookies } from 'next/headers';
import { fetchUserAttributes, fetchAuthSession } from 'aws-amplify/auth/server';

//export const preferredRegion = 'iad1'; // only execute this function on iad1
export const dynamic = 'force-dynamic'; // no caching

const APIURL = process.env.BACKEND_BASE_URL || '';

async function handler(request: Request): Promise<Response> {
  // Extract the URL from the request
  const url = new URL(request.url);

  const apiUrl = url.pathname.replace(/^\/api/, APIURL) + url.search;

  // Create a new Headers object from the original request headers
  const headers = new Headers();
  headers.set('Content-Type', 'application/json');
  headers.set('Accept', 'application/json');

  try {
    if (APIURL.includes('localhost') || APIURL.includes('127.0.0.1')) {
      const user = await runWithAmplifyServerContext({
        nextServerContext: { cookies },
        operation: (contextSpec) => fetchUserAttributes(contextSpec)
      });
      headers.set('cognito-sub', user.sub!);
    } else {
      const session = await runWithAmplifyServerContext({
        nextServerContext: { cookies },
        operation: (contextSpec) => fetchAuthSession(contextSpec)
      });

      headers.set('cognito-id-token', session.tokens!.idToken!.toString());
    }
  } catch (e) {
    if (e !== 'No current user') {
      console.log(e);
    }
  }

  // Create a new request object with the updated URL and original request properties
  const isGetHead = ['GET', 'HEAD'].includes(request.method);
  const newRequest = new Request(apiUrl, {
    method: request.method,
    headers: headers,
    body: isGetHead ? undefined : await request.text()
  });

  // Forward the request and return the response
  return fetch(newRequest);
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
