import React from 'react';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import getQueryClient from '#/src/utils/getQueryClient';
import { serverFetch } from '#/src/api/serverFetch';
import type { AdsAccount } from '#/src/types/Workspace';
import {
  AdAccountsQueryKey,
  getAdAccountsQueryKey,
  getAdAccountsQueryUrl
} from '#/src/queries/useAdAccountsQuery';
import { getWorkspaceId } from '#/src/api/serverSessionWorkspace';
import DashboardHomePageContent from './content';

export const dynamic = 'force-dynamic';

export default async function DashboardHomePage() {
  const queryClient = getQueryClient();
  const workspaceId = await getWorkspaceId();

  if (workspaceId) {
    // ad accounts
    await queryClient.prefetchQuery<AdsAccount[], AxiosError, AdsAccount[], AdAccountsQueryKey>({
      queryKey: getAdAccountsQueryKey(workspaceId),
      queryFn: ({ queryKey }) =>
        serverFetch(getAdAccountsQueryUrl(queryKey[1]), {
          init: { next: { revalidate: 60 * 10 } }
        })
    });
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <DashboardHomePageContent />
    </HydrationBoundary>
  );
}
