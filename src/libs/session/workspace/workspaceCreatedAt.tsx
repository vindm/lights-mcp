import { cookies } from 'next/headers';
import { workspaceCreatedAtCookieName } from '#/src/libs/session/consts';

export async function getSessionWorkspaceCreatedAt(): Promise<number | undefined> {
  const value = (await cookies()).get(workspaceCreatedAtCookieName)?.value;

  if (value) {
    return Number(value);
  }

  return undefined;
}
