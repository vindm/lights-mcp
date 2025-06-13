'use server';
import { fetchAuthSession, fetchUserAttributes } from 'aws-amplify/auth/server';
import { cookies } from 'next/headers';
import { runWithAmplifyServerContext } from '#/src/libs/amplify/amplifyServerUtils';
import { config } from '../../config';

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
    request = new Request(request.startsWith('/') ? `${config.apiUrl}${request}` : request);
  }

  const url = new URL(request.url);
  const apiUrl = url.pathname.replace(/^\/api/, config.apiUrl) + url.search;
  const method = request.method;

  const isMultipart =
    request.headers.get('Content-Type')?.includes('multipart/form-data') &&
    request.method === 'POST';

  let headers;
  try {
    headers = await getApiRequestHeaders({ isMultipart });
  } catch (e) {
    if (e !== 'No current user') {
      console.error(e);
    }

    throw e;
  }

  const isGetHead = ['GET', 'HEAD'].includes(method);
  const body = isGetHead
    ? undefined
    : isMultipart
      ? await request.formData()
      : await request.text();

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

const getApiRequestHeaders = async ({ isMultipart }: { isMultipart?: boolean }) => {
  const headers = new Headers();

  if (!isMultipart) {
    headers.set('Content-Type', 'application/json');
    headers.set('Accept', 'application/json');
  }

  if (config.apiUrl.includes('localhost') || config.apiUrl.includes('127.0.0.1')) {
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
