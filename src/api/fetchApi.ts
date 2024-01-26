import { runWithAmplifyServerContext } from '#/src/utils/amplifyServerUtils';
import { cookies } from 'next/headers';
import { fetchAuthSession, fetchUserAttributes } from 'aws-amplify/dist/esm/auth/server';

export const API_URL = process.env.BACKEND_BASE_URL || '';

export const fetchApi = async (request: string | Request) => {
  if (typeof request === 'string') {
    request = new Request(
      request.startsWith('/') ? `${process.env.BACKEND_BASE_URL}${request}` : request
    );
  }

  const url = new URL(request.url);
  const apiUrl = url.pathname.replace(/^\/api/, API_URL) + url.search;

  const method = request.method;
  const headers = await getApiRequestHeaders();

  const isGetHead = ['GET', 'HEAD'].includes(method);
  const body = isGetHead ? undefined : await request.text();

  const newRequest = new Request(apiUrl, {
    method,
    headers,
    body
  });

  return fetch(newRequest);
};

export const getApiRequestHeaders = async () => {
  const headers = new Headers();
  headers.set('Content-Type', 'application/json');
  headers.set('Accept', 'application/json');

  try {
    if (API_URL.includes('localhost') || API_URL.includes('127.0.0.1')) {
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

  return headers;
};
