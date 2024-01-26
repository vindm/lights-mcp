import React from 'react';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import { fetchApi } from '#/src/api/fetchApi';
import { getMembersQueryKey, getMembersQueryUrl } from '#/src/queries/useMembersQuery';
import { getWorkspaceId } from '#/src/components/workspace/WorkspaceGate';
import { PageContent } from './content';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const queryClient = getQueryClient();

  const workspaceId = getWorkspaceId();

  if (workspaceId) {
    await queryClient.prefetchQuery({
      queryKey: getMembersQueryKey(workspaceId),
      queryFn: () => fetchApi(getMembersQueryUrl(workspaceId)).then((res) => res.json())
    });
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PageContent />
    </HydrationBoundary>
  );
}
