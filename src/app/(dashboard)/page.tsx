import React from 'react';
import type { AxiosError } from 'axios';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import { serverFetch } from '#/src/api/serverFetch';
import type { AdsAccount } from '#/src/types/Workspace';
import {
  AdAccountsQueryKey,
  getAdAccountsQueryKey,
  getAdAccountsQueryUrl
} from '#/src/queries/useAdAccountsQuery';
import { getSessionWorkspaceId } from '#/src/api/session/workspace';
import { DashboardHome } from './content';

export const dynamic = 'force-dynamic';

export default async function DashboardHomePage() {
  const queryClient = getQueryClient();
  const workspaceId = await getSessionWorkspaceId();

  if (workspaceId) {
    // ad accounts
    await queryClient.prefetchQuery<AdsAccount[], AxiosError, AdsAccount[], AdAccountsQueryKey>({
      queryKey: getAdAccountsQueryKey(workspaceId),
      queryFn: ({ queryKey }) => serverFetch(getAdAccountsQueryUrl(queryKey[1]))
    });
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <DashboardHome />
    </HydrationBoundary>
  );
}
