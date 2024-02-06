'use client';
import 'aws-amplify/auth/enable-oauth-listener';
import { useEffect, useState } from 'react';
import { Hub } from 'aws-amplify/utils';
import { getCurrentUser } from '@aws-amplify/auth';
import { AuthRedirecting } from '#/src/components/auth/AuthenticationLayout';
import { useRouter } from 'next/navigation';

export default function Page() {
  const navigate = useRouter();
  const [foundUser, setFoundUser] = useState<boolean>(false);
  const [customState, setCustomState] = useState<{ nextUrl?: string }>();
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
      fetch('/api/user/me').then((resp) => {
        navigate.replace(customState?.nextUrl || '/');
      });
    }
  }, [customState]);

  return <AuthRedirecting />;
}
