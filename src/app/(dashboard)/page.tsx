import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import React from 'react';
import { serverFetch } from '#/src/api/serverFetch';
import { getSessionWorkspaceId } from '#/src/api/session/workspace';
import {
  AdAccountsQueryKey,
  getAdAccountsQueryKey,
  getAdAccountsQueryUrl
} from '#/src/queries/useAdAccountsQuery';
import { AdsAccount } from '#/src/types/AdsAccount';
import getQueryClient from '#/src/utils/getQueryClient';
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
