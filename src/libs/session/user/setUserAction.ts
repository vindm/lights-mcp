'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { userCreatedAtCookieName, userIdCookieName } from '#/src/libs/session/consts';

export async function setUserAction({
  userId,
  createdAt,
  redirectTo
}: {
  userId: string | null;
  createdAt: number | null;
  redirectTo?: string;
}) {
  const cookieStore = await cookies();

  if (userId) {
    cookieStore.set(userIdCookieName, userId, {
      path: '/',
      httpOnly: true
    });
  } else {
    cookieStore.delete(userIdCookieName);
  }

  if (createdAt) {
    cookieStore.set(userCreatedAtCookieName, createdAt.toString(), {
      path: '/',
      httpOnly: true
    });
  } else {
    cookieStore.delete(userCreatedAtCookieName);
  }

  if (redirectTo) {
    redirect(redirectTo); // this will cause a full SSR navigation using updated cookies
  }
}
