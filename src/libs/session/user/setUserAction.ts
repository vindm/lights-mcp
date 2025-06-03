'use server';

import { cookies } from 'next/headers';
import { userCreatedAtCookieName, userIdCookieName } from '#/src/libs/session/consts';
import { setWorkspaceAction } from '#/src/libs/session/workspace/setWorkspaceAction';

export async function setUserAction({
  userId,
  createdAt
}: {
  userId: string | null;
  createdAt: number | null;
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

  await setWorkspaceAction({ workspaceId: null, createdAt: null, belongsToUser: false });
}
