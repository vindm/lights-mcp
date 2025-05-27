'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { AuthRedirecting } from '#/packages/authentication/components/AuthRedirecting';
import { URL_FROM_PARAM } from '#/src/libs/session/consts';

export default function LogoutPage() {
  const analytics = useAnalytics();
  const searchParams = useSearchParams();
  const from = searchParams?.get(URL_FROM_PARAM);
  const [redirectTo, setRedirectTo] = useState<string | null>(null);

  useEffect(() => {
    fetch('/logout/delete-cookies', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      cache: 'no-store'
    })
      .then(() => analytics.reset())
      .then(() => setRedirectTo(`/login?${URL_FROM_PARAM}=${from ?? ''}`));
  }, [analytics]);

  useEffect(() => {
    if (redirectTo) {
      window.location.replace(redirectTo);
    }
  }, [redirectTo]);

  return <AuthRedirecting msg='Logging out...' />;
}
