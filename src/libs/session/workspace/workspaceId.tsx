import { cookies } from 'next/headers';
import { workspaceIdCookieName } from '#/src/libs/session/consts';

export async function getSessionWorkspaceId(): Promise<string | undefined> {
  return (await cookies()).get(workspaceIdCookieName)?.value;
}
