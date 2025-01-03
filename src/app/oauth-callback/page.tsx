'use client';

import 'aws-amplify/auth/enable-oauth-listener';
import { getCurrentUser } from '@aws-amplify/auth';
import { Hub } from 'aws-amplify/utils';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AuthProvider, useIdentifyUser, useTrackUserAuth } from '#/packages/analytics';
import { AuthRedirecting } from '#/packages/authentication/components/AuthRedirecting';

export default function Page() {
  const navigate = useRouter();
  const [foundUser, setFoundUser] = useState<boolean>(false);
  const [customState, setCustomState] = useState<{
    nextUrl?: string;
    provider: AuthProvider;
    source?: string;
  }>();

  const identifyUser = useIdentifyUser();
  const trackUserAuth = useTrackUserAuth();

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
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (customState && foundUser) {
      identifyUser()
        .then(() => trackUserAuth({ provider: customState?.provider, source: customState?.source }))
        .then(() => {
          navigate.replace(customState?.nextUrl || '/');
        });
    }
  }, [customState]);

  return <AuthRedirecting />;
}
