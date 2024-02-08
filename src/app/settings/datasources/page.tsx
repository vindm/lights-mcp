import React from 'react';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import { serverFetch } from '#/src/api/serverFetch';
import { getAdAccountsQueryKey, getAdAccountsQueryUrl } from '#/src/queries/useAdAccountsQuery';
import { getWorkspaceId } from '#/src/api/serverSession';
import { PageContent } from './content';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const queryClient = getQueryClient();

  const workspaceId = await getWorkspaceId();

  if (workspaceId) {
    await queryClient.prefetchQuery({
      queryKey: getAdAccountsQueryKey(workspaceId),
      queryFn: () =>
        serverFetch(getAdAccountsQueryUrl(workspaceId), {
          init: { next: { revalidate: 60 * 10 } }
        })
    });
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PageContent />
    </HydrationBoundary>
  );
}
