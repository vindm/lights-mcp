'use client';
import 'aws-amplify/auth/enable-oauth-listener';
import { useEffect, useState } from 'react';
import Navigate from '#/src/components/Navigate';
import { Hub } from 'aws-amplify/utils';
import { getCurrentUser } from '@aws-amplify/auth';

export default function Page() {
  const [user, setUser] = useState();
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
        setUser(resp.json());
      });
    }
  }, [customState]);

  if (user) {
    return <Navigate to={customState?.nextUrl || '/'} />;
  }
  return <div></div>;
}
