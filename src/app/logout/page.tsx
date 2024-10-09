'use client';

import { useEffect } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { AuthRedirecting } from '#/packages/authentication/components/AuthRedirecting';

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
