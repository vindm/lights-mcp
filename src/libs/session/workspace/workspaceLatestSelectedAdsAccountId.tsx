import { cookies } from 'next/headers';
import { workspaceLatestSelectedAdsAccountIdCookieName } from '#/src/libs/session/consts';
import { getSessionWorkspaceId } from './workspaceId';

export async function getWorkspaceLatestSelectedAdsAccountId(): Promise<string | undefined> {
  const value = await getWorkspaceLatestSelectedAdsAccountIds();

  return value?.[0];
}

export async function getWorkspaceLatestSelectedAdsAccountIds(): Promise<string[] | undefined> {
  const workspaceId = await getSessionWorkspaceId();
  const value = (await cookies()).get(
    `${workspaceLatestSelectedAdsAccountIdCookieName}-${workspaceId}`
  )?.value;

  return value?.split(', ');
}
