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
    withCognitoToken?: boolean;
    onError?: (response: any) => any;
    onSuccess?: (data: any) => any;
  }
) {
  const {
    pure,
    init = { cache: 'no-store' },
    withCognitoToken = false,
    onError = defaultOnFetchError,
    onSuccess = defaultOnFetchSuccess
  } = opts || {};

  if (typeof request === 'string') {
    request = new Request(
      request.startsWith('/adgen/')
        ? `${config.adgenApiUrl}${request}`
        : request.startsWith('/')
          ? `${config.apiUrl}${request}`
          : request
    );
  }

  const url = new URL(request.url);
  let apiUrl = url.pathname;

  if (apiUrl.startsWith('/api/adgen')) {
    apiUrl = apiUrl.replace(/^\/api/, config.adgenApiUrl) + url.search;
  } else if (apiUrl.startsWith('/api')) {
    apiUrl = apiUrl.replace(/^\/api/, config.apiUrl) + url.search;
  } else {
    console.error('fetch', {
      url: apiUrl
    });
  }

  const method = request.method;
  const initHeaders = new Headers(request.headers);

  const isMultipart =
    method === 'POST' && initHeaders.get('Content-Type')?.includes('multipart/form-data');

  let headers;
  try {
    headers = await getApiRequestHeaders({
      isMultipart,
      withCognitoToken,
      withUserSub: apiUrl.includes('localhost') || apiUrl.includes('127.0.0.1')
      // headers: initHeaders
    });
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
          url: newRequest.url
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

export const getApiRequestHeaders = async ({
  headers: initHeaders,
  isMultipart,
  withUserSub,
  withCognitoToken
}: {
  headers?: Headers;
  isMultipart?: boolean;
  withUserSub?: boolean;
  withCognitoToken?: boolean;
}) => {
  const headers = new Headers();

  if (!isMultipart) {
    headers.set('Content-Type', 'application/json');
    headers.set('Accept', 'application/json');
  }

  initHeaders?.forEach((value, key) => {
    headers.set(key, value);
  });

  if (withCognitoToken) {
    headers.delete('Content-Length');
    headers.delete('Cookie');
  }

  if (withUserSub) {
    try {
      const user = await runWithAmplifyServerContext({
        nextServerContext: { cookies },
        operation: (contextSpec) => fetchUserAttributes(contextSpec)
      });

      headers.set('cognito-sub', user.sub!);
    } catch (error) {
      console.warn(error);
    }
  }

  if (!withUserSub || withCognitoToken) {
    try {
      const session = await runWithAmplifyServerContext({
        nextServerContext: { cookies },
        operation: (contextSpec) => fetchAuthSession(contextSpec)
      });

      if (!session.tokens) {
        // tokens being undefined indicates the issue that is reported here: https://github.com/aws-amplify/amplify-js/issues/14534
        // if we continue to observe this error, it suggests that the released fix mentioned in the issue is not actually resolving the unexpected 401 errors as we thought it would
        // eslint-disable-next-line no-console
        console.log('[SERVER FETCH] No tokens found');
      }

      headers.set('cognito-id-token', session.tokens?.idToken!.toString() || '');
    } catch (error) {
      console.warn(error);
    }
  }

  return headers;
};
