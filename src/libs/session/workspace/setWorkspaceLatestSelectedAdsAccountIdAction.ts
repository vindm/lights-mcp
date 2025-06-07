'use server';

import { cookies } from 'next/headers';
import { workspaceLatestSelectedAdsAccountIdCookieName } from '#/src/libs/session/consts';
import { getSessionWorkspaceId } from './workspaceId';

export async function setWorkspaceLatestSelectedAdsAccountIdAction({
  latestSelectedAdsAccountId
}: {
  latestSelectedAdsAccountId?: string | null;
}) {
  const cookieStore = await cookies();
  const workspaceId = await getSessionWorkspaceId();

  if (latestSelectedAdsAccountId) {
    cookieStore.set(
      `${workspaceLatestSelectedAdsAccountIdCookieName}-${workspaceId}`,
      latestSelectedAdsAccountId,
      {
        path: '/',
        httpOnly: true
      }
    );
  }
}
