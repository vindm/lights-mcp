import { cookies } from 'next/headers';
import { workspaceLatestSelectedAdsAccountIdCookieName } from '#/src/libs/session/consts';
import { getSessionWorkspaceId } from './workspaceId';

export async function getWorkspaceLatestSelectedAdsAccountId(): Promise<string | undefined> {
  const workspaceId = await getSessionWorkspaceId();
  return (await cookies()).get(`${workspaceLatestSelectedAdsAccountIdCookieName}-${workspaceId}`)
    ?.value;
}
