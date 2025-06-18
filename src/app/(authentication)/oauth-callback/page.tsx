'use client';

import 'aws-amplify/auth/enable-oauth-listener';
import { getCurrentUser } from '@aws-amplify/auth';
import { Hub } from 'aws-amplify/utils';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AuthProvider, useIdentifyUser, useTrackUserAuth } from '#/packages/analytics';
import { AuthRedirecting } from '#/packages/authentication/components/AuthRedirecting';
import { firstLetterUp } from '#/packages/ui';
import { ErrorPage } from '#/src/components/ErrorPage';
import { URL_FROM_PARAM } from '#/src/libs/session/consts';

interface CustomOAuthState {
  nextUrl?: string;
  provider: AuthProvider;
  source?: string;
}

const INITIAL_TIMEOUT = 30000;
const RETRY_TIMEOUT = 15000;
const MAX_RETRY_ATTEMPTS = 2;

const setupImmediateFallback = () => {
  if (typeof window !== 'undefined') {
    (window as any).__oauthCallbackLoaded = false;

    setTimeout(() => {
      if (!(window as any).__oauthCallbackLoaded) {
        const url = new URL(window.location.href);
        const fromParam = url.searchParams.get('from') || '/';
        const loginUrl = `/login?error=js_load_failed&${URL_FROM_PARAM}=${encodeURIComponent(fromParam)}`;

        window.location.href = loginUrl;
      }
    }, 30000);
  }
};

setupImmediateFallback();

export default function Page() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [error, setError] = useState(searchParams.get('error'));
  const [errorDescription, setErrorDescription] = useState(searchParams.get('error_description'));
  const [foundUser, setFoundUser] = useState<boolean>(false);
  const [customState, setCustomState] = useState<CustomOAuthState>();
  const [isProcessing, setIsProcessing] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hasHandledRef = useRef(false);

  const identifyUser = useIdentifyUser();
  const trackUserAuth = useTrackUserAuth();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      (window as any).__oauthCallbackLoaded = true;
    }
  }, []);

  const formatErrorMessage = (message: string | null) => {
    if (!message) {
      return 'An error occurred during authentication';
    }

    if (message?.includes('attributes required:')) {
      const attributes = message.match(/\[(.*?)\]/)?.[1] || '';
      return (
        <span>
          We could not find {attributes} attached to your account.
          <br />
          Please sign up using email.
        </span>
      );
    }

    if (message.includes('Permissions error;')) {
      return (
        <span>
          We could not get permissions to access your account.
          <br />
          Please try again.
        </span>
      );
    }

    return message;
  };

  const handleAuthError = useCallback((errorMsg: string, description?: string) => {
    setError(errorMsg);
    setErrorDescription(description || errorMsg);
    setIsProcessing(false);
  }, []);

  const redirectToLogin = useCallback(
    (errorParam?: string) => {
      const params = new URLSearchParams();
      if (errorParam) {
        params.set('error', errorParam);
      }
      const fromUrl = customState?.nextUrl || searchParams.get('from') || '/';
      params.set(URL_FROM_PARAM, fromUrl);

      const loginUrl = `/login?${params.toString()}`;
      router.replace(loginUrl);
    },
    [router, customState?.nextUrl, searchParams]
  );

  const handleTimeout = useCallback(() => {
    if (retryCount < MAX_RETRY_ATTEMPTS) {
      setRetryCount((prev) => {
        const newCount = prev + 1;
        return newCount;
      });

      getCurrentUser()
        .then((_user) => {
          setFoundUser(true);
        })
        .catch((_err) => {
          if (retryCount + 1 >= MAX_RETRY_ATTEMPTS) {
            redirectToLogin('oauth_timeout');
          }
        });
    } else {
      redirectToLogin('oauth_timeout');
    }
  }, [retryCount, redirectToLogin]);

  const processAuthSuccess = useCallback(async () => {
    if (hasHandledRef.current || isProcessing) {
      return;
    }

    hasHandledRef.current = true;
    setIsProcessing(true);

    try {
      await identifyUser();

      if (customState?.provider) {
        await trackUserAuth({
          provider: customState.provider,
          source: customState.source
        });
      }

      const redirectUrl = customState?.nextUrl || '/';
      router.replace(redirectUrl);
    } catch (err) {
      handleAuthError(
        'Authentication completed but failed to finalize',
        err instanceof Error ? err.message : 'Unknown error'
      );
    }
  }, [customState, identifyUser, trackUserAuth, router, handleAuthError, isProcessing]);

  useEffect(() => {
    const unsubscribe = Hub.listen('auth', ({ payload }) => {
      const { event, data } = payload as { event: string; data?: any };

      switch (event) {
        case 'signInWithRedirect':
          getCurrentUser()
            .then((_user) => {
              setFoundUser(true);
            })
            .catch((_err) => {
              handleAuthError('Failed to verify user authentication');
            });
          break;

        case 'customOAuthState':
          try {
            if (typeof data === 'string') {
              const parsedState: CustomOAuthState = JSON.parse(data);
              setCustomState(parsedState);
            } else if (data && typeof data === 'object') {
              setCustomState(data as CustomOAuthState);
            }
          } catch (parseError) {
            handleAuthError('Failed to get your data');
          }
          break;

        case 'signInWithRedirect_failure':
          handleAuthError('OAuth authentication failed', data?.message || 'Unknown OAuth error');
          break;
      }
    });

    return () => {
      unsubscribe();
    };
  }, [handleAuthError]);

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    const timeoutDuration = retryCount === 0 ? INITIAL_TIMEOUT : RETRY_TIMEOUT;

    timeoutRef.current = setTimeout(() => {
      handleTimeout();
    }, timeoutDuration);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [handleTimeout, retryCount]);

  useEffect(() => {
    if (foundUser && !error && !isProcessing) {
      processAuthSuccess();
    }
  }, [foundUser, error, isProcessing, processAuthSuccess]);

  useEffect(() => {
    const urlError = searchParams.get('error');
    const urlErrorDescription = searchParams.get('error_description');

    if (urlError) {
      handleAuthError(urlError, urlErrorDescription || undefined);
    }
  }, [searchParams, handleAuthError]);

  if (error) {
    return (
      <ErrorPage
        title={'Authentication Error'}
        subtitle={formatErrorMessage(errorDescription)}
        fallbackURL={`/logout?${URL_FROM_PARAM}=/signup`}
        buttonText={'Try Again'}
        status={400}
      />
    );
  }

  const authMessage = customState?.provider
    ? `Authenticating with ${firstLetterUp(customState?.provider)}...`
    : 'Redirecting...';

  return (
    <div>
      <AuthRedirecting msg={authMessage} />
    </div>
  );
}
