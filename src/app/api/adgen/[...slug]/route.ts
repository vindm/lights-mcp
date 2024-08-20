'use server';
import { fetchAuthSession, fetchUserAttributes } from 'aws-amplify/auth/server';
import { cookies } from 'next/headers';
import { runWithAmplifyServerContext } from '#/src/utils/amplifyServerUtils';

const ADGEN_API_URL =
  process.env.ADGEN_API_URL || process.env.BACKEND_BASE_URL || 'http://127.0.0.1:8000/api';

async function handler(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const apiUrl = ADGEN_API_URL + url.pathname.replace(/^\/api/, '') + url.search;

  const cognitoHeaders = await getCognitoHeaders();
  const mergedHeaders = new Headers(request.headers);
  cognitoHeaders.forEach((value, key) => {
    mergedHeaders.set(key, value);
  });
  mergedHeaders.delete('content-length');
  mergedHeaders.delete('cookie');

  const options = {
    method: request.method,
    headers: mergedHeaders,
    duplex: 'half',
    body: request.body
  };

  const apiRequest = new Request(apiUrl, options);

  return fetch(apiRequest, { cache: 'no-store', redirect: 'follow' });
}

const getCognitoHeaders = async () => {
  const headers = new Headers();
  if (ADGEN_API_URL.includes('localhost') || ADGEN_API_URL.includes('127.0.0.1')) {
    const user = await runWithAmplifyServerContext({
      nextServerContext: { cookies },
      operation: (contextSpec) => fetchUserAttributes(contextSpec)
    });

    headers.set('cognito-sub', user.sub!);
  }
  const session = await runWithAmplifyServerContext({
    nextServerContext: { cookies },
    operation: (contextSpec) => fetchAuthSession(contextSpec)
  });

  headers.set('cognito-id-token', session.tokens?.idToken!.toString() || '');
  return headers;
};

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
