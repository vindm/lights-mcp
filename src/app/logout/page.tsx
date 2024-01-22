'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';

export default function LogoutPage() {
  const router = useRouter();
  useCallback(() => {
    fetch('/logout/delete-cookies', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    }).then(() => {
      router.replace('/login');
    });
  }, []);
  return <div>Logging out...</div>;
}
