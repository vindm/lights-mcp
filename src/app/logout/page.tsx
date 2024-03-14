'use client';

import { useEffect } from 'react';
import { AuthRedirecting } from '#/src/components/auth/AuthenticationLayout';
import { cookies } from 'next/headers';
import { useAnalytics } from '#/src/app/analytics';

export default function LogoutPage() {
  const analytics = useAnalytics();
  useEffect(() => {
    fetch('/logout/delete-cookies', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      cache: 'no-store'
    })
      .then(() => analytics.reset())
      .then(() => window.location.replace('/login'));
  }, []);

  return <AuthRedirecting msg='Logging out...' />;
}
