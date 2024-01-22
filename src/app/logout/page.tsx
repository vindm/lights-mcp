'use client';

import { useEffect } from 'react';
import { signOut } from 'aws-amplify/auth';
import { useRouter } from 'next/navigation';
import { cookies } from 'next/headers';

export default function LogoutPage() {
  const router = useRouter();
  useEffect(() => {
    signOut().then(() => {
      const cookieStore = cookies();
      cookieStore.getAll().forEach((cookie) => {
        cookieStore.delete(cookie.name);
      });
      router.push('/login');
    });
  });
  return <div>Logging out...</div>;
}
