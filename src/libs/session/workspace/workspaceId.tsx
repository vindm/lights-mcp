import { cookies } from 'next/headers';
import { organizationIdCookieName, workspaceIdCookieName } from '#/src/libs/session/consts';

export async function getSessionWorkspaceId(): Promise<string | undefined> {
  return (await cookies()).get(workspaceIdCookieName)?.value;
}

export async function getSessionOrganizationId(): Promise<string | undefined> {
  return (await cookies()).get(organizationIdCookieName)?.value;
}
