'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function logoutAction({ redirectTo }: { redirectTo?: string }) {
  const cookieStore = await cookies();

  cookieStore.getAll().forEach((cookie) => {
    cookieStore.delete(cookie.name);
  });

  if (redirectTo) {
    redirect(redirectTo); // this will cause a full SSR navigation using updated cookies
  }
}
