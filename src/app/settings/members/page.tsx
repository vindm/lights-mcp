import React from 'react';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import { serverFetch } from '#/src/api/serverFetch';
import { getMembersQueryKey, getMembersQueryUrl } from '#/src/queries/useMembersQuery';
import { getWorkspaceId } from '#/src/api/serverSessionWorkspace';
import { PageContent } from './content';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const queryClient = getQueryClient();

  const workspaceId = await getWorkspaceId();

  if (workspaceId) {
    await queryClient.prefetchQuery({
      queryKey: getMembersQueryKey(workspaceId),
      queryFn: () =>
        serverFetch(getMembersQueryUrl(workspaceId), {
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
