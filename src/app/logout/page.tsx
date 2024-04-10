'use client';

import { cookies } from 'next/headers';
import { useEffect } from 'react';
import { useAnalytics } from '#/src/app/analytics';
import { AuthRedirecting } from '#/src/components/auth/AuthRedirecting';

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
