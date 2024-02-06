'use client';

import { useEffect } from 'react';
import { AuthRedirecting } from '#/src/components/auth/AuthenticationLayout';

export default function LogoutPage() {
  useEffect(() => {
    fetch('/logout/delete-cookies', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    }).then(() => {
      window.location.replace('/login');
    });
  }, []);

  return <AuthRedirecting />;
}
