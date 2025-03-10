'use server';
import { fetchAuthSession, fetchUserAttributes } from 'aws-amplify/auth/server';
import { cookies } from 'next/headers';
import { runWithAmplifyServerContext } from '#/src/utils/amplifyServerUtils';

const API_URL = process.env.BACKEND_BASE_URL || '';

const defaultOnFetchError = (response?: any) => {
  if (response.status === 404) {
    return null;
  }

  throw new Error(response?.error || 'Unknown error');
};
const defaultOnFetchSuccess = (data: any) => {
  return data;
};

export async function serverFetch(
  request: string | Request,
  opts?: {
    pure?: boolean;
    init?: RequestInit;
    onError?: (response: any) => any;
    onSuccess?: (data: any) => any;
  }
) {
  const {
    pure,
    init = { cache: 'no-store' },
    onError = defaultOnFetchError,
    onSuccess = defaultOnFetchSuccess
  } = opts || {};

  if (typeof request === 'string') {
    request = new Request(
      request.startsWith('/') ? `${process.env.BACKEND_BASE_URL}${request}` : request
    );
  }

  const url = new URL(request.url);
  const apiUrl = url.pathname.replace(/^\/api/, API_URL) + url.search;
  const method = request.method;

  let headers;
  try {
    headers = await getApiRequestHeaders();
  } catch (e) {
    if (e !== 'No current user') {
      console.error(e);
    }

    throw e;
  }

  const isGetHead = ['GET', 'HEAD'].includes(method);
  const body = isGetHead ? undefined : await request.text();

  const newRequest = new Request(apiUrl, {
    method,
    headers,
    body
  });

  if (pure) {
    return fetch(newRequest, init);
  }

  return fetch(newRequest, init)
    .then((response) => (response.ok ? response.json() : Promise.reject(response)))
    .then((data) => {
      if (data.error) {
        throw new Error(data.error);
      }
      return onSuccess(data);
    })
    .catch((response) => {
      console.error({
        request: {
          url: request.url
        },
        response: {
          status: response.status,
          statusText: response.statusText,
          cacheState: response.cacheState
        }
      });

      return onError(response);
    });
}

const getApiRequestHeaders = async () => {
  const headers = new Headers();

  headers.set('Content-Type', 'application/json');
  headers.set('Accept', 'application/json');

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

    headers.set('cognito-id-token', session.tokens?.idToken!.toString() || '');
  }

  return headers;
};
