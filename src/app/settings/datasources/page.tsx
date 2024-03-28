import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import React from 'react';
import { serverFetch } from '#/src/api/serverFetch';
import { getSessionWorkspaceId } from '#/src/api/session/workspace';
import {
  AdAccountsQueryKey,
  getAdAccountsQueryKey,
  getAdAccountsQueryUrl
} from '#/src/queries/useAdAccountsQuery';
import { AdsAccount } from '#/src/types/Workspace';
import getQueryClient from '#/src/utils/getQueryClient';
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

export default DataSourcesPage;
