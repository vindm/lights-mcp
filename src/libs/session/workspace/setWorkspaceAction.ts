'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  workspaceBelongsToUserCookieName,
  workspaceCreatedAtCookieName,
  workspaceIdCookieName
} from '#/src/libs/session/consts';

export async function setWorkspaceAction({
  workspaceId,
  createdAt,
  belongsToUser = true,
  redirectTo
}: {
  workspaceId: string | null;
  createdAt: number | null;
  belongsToUser?: boolean;
  redirectTo?: string;
}) {
  const cookieStore = await cookies();

  if (workspaceId) {
    cookieStore.set(workspaceIdCookieName, workspaceId, {
      path: '/',
      httpOnly: true
    });
  } else {
    cookieStore.delete(workspaceIdCookieName);
  }

  if (createdAt) {
    cookieStore.set(workspaceCreatedAtCookieName, createdAt.toString(), {
      path: '/',
      httpOnly: true
    });
  } else {
    cookieStore.delete(workspaceCreatedAtCookieName);
  }

  cookieStore.set(workspaceBelongsToUserCookieName, belongsToUser ? '1' : '0', {
    path: '/',
    httpOnly: true
  });

  if (redirectTo) {
    redirect(redirectTo); // this will cause a full SSR navigation using updated cookies
  }
}
