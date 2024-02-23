import React, { Suspense } from 'react';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import { serverFetch } from '#/src/api/serverFetch';
import { getMembersQueryKey, getMembersQueryUrl } from '#/src/queries/useMembersQuery';
import { getSessionWorkspaceId } from '#/src/api/session/workspace';
import { PageFallback } from '#/src/components/Page/PageFallback';
import { PageContent } from './content';

export const dynamic = 'force-dynamic';

async function MembersPage() {
  const queryClient = getQueryClient();
  const workspaceId = await getSessionWorkspaceId();

  if (workspaceId) {
    await queryClient.prefetchQuery({
      queryKey: getMembersQueryKey(workspaceId),
      queryFn: () => serverFetch(getMembersQueryUrl(workspaceId))
    });
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PageContent />
    </HydrationBoundary>
  );
}

export default async function Page() {
  return (
    <Suspense fallback={<PageFallback />}>
      <MembersPage />
    </Suspense>
  );
}
