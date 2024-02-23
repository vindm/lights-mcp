import React, { Suspense } from 'react';
import { AxiosError } from 'axios';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { getSessionWorkspaceId } from '#/src/api/session/workspace';
import { serverFetch } from '#/src/api/serverFetch';
import { AdsAccount } from '#/src/types/Workspace';
import getQueryClient from '#/src/utils/getQueryClient';
import {
  AdAccountsQueryKey,
  getAdAccountsQueryKey,
  getAdAccountsQueryUrl
} from '#/src/queries/useAdAccountsQuery';
import { PageFallback } from '#/src/components/Page/PageFallback';
import { PageContent } from './content';

export const dynamic = 'force-dynamic';

async function DataSourcesPage() {
  const queryClient = getQueryClient();

  const workspaceId = await getSessionWorkspaceId();

  if (workspaceId) {
    await queryClient.prefetchQuery<AdsAccount[], AxiosError, AdsAccount[], AdAccountsQueryKey>({
      queryKey: getAdAccountsQueryKey(workspaceId),
      queryFn: () => serverFetch(getAdAccountsQueryUrl(workspaceId))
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
      <DataSourcesPage />
    </Suspense>
  );
}
