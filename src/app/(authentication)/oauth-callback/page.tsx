'use client';

import 'aws-amplify/auth/enable-oauth-listener';
import { getCurrentUser } from '@aws-amplify/auth';
import { Hub } from 'aws-amplify/utils';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AuthProvider, useIdentifyUser, useTrackUserAuth } from '#/packages/analytics';
import { AuthRedirecting } from '#/packages/authentication/components/AuthRedirecting';
import { ErrorPage } from '#/src/components/ErrorPage';
import { URL_FROM_PARAM } from '#/src/libs/session/consts';

export default function Page() {
  const navigate = useRouter();
  const searchParams = useSearchParams();

  const [error, setError] = useState(searchParams.get('error'));
  const [errorDescription, setErrorDescription] = useState(searchParams.get('error_description'));
  const [foundUser, setFoundUser] = useState<boolean>(false);
  const [customState, setCustomState] = useState<{
    nextUrl?: string;
    provider: AuthProvider;
    source?: string;
  }>();

  const timeoutRef = useRef<any>(null);

  const router = useRouter();
  const identifyUser = useIdentifyUser();
  const trackUserAuth = useTrackUserAuth();

  const formatErrorMessage = (message: string | null) => {
    if (!message) return 'An error occurred';
    if (message.includes('attributes required:')) {
      const attributes = message.match(/\[(.*?)\]/)?.[1] || '';
      return (
        <span>
          We could not find {attributes} attached to your account.
          <br />
          Please sign up using email.
        </span>
      );
    }
    return message;
  };

  useEffect(() => {
    const unsubscribe = Hub.listen('auth', ({ payload: { event, data } }) => {
      switch (event) {
        case 'signInWithRedirect':
          getCurrentUser().then(() => {
            setFoundUser(true);
          });
          break;
        case 'customOAuthState':
          setCustomState(JSON.parse(data));
      }
    });

    return () => {
      return unsubscribe();
    };
  }, []);

  const hasHandled = useRef(false);

  useEffect(() => {
    if (customState && foundUser) {
      hasHandled.current = true;
      identifyUser()
        .then(() =>
          trackUserAuth({
            provider: customState?.provider,
            source: customState?.source
          })
        )
        .then(() => router.replace(customState?.nextUrl || '/'))
        .catch((err) => {
          console.error(err);
          setError(err);
          setErrorDescription(err.message);
        });
    } else if (!customState && !foundUser) {
      timeoutRef.current && clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        navigate.refresh();
      }, 10000);
    }

    return () => timeoutRef.current && clearTimeout(timeoutRef.current);
  }, [identifyUser, trackUserAuth, customState, foundUser]);

  if (error) {
    return (
      <ErrorPage
        title={'Unexpected error'}
        subtitle={formatErrorMessage(errorDescription)}
        fallbackURL={`/logout?${URL_FROM_PARAM}=/signup`}
        buttonText={'Sign up again'}
        status={400}
      />
    );
  }

  return <AuthRedirecting />;
}
