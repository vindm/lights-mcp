'use server';

import { cookies } from 'next/headers';
import {
  workspaceBelongsToUserCookieName,
  workspaceCreatedAtCookieName,
  workspaceIdCookieName
} from '#/src/libs/session/consts';

export async function setWorkspaceAction({
  workspaceId,
  createdAt,
  belongsToUser = true
}: {
  workspaceId: string | null;
  createdAt: number | null;
  belongsToUser?: boolean;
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
}
