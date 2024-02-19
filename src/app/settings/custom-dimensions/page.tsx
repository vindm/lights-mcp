import React from 'react';
import { AxiosError } from 'axios';
import { DefaultError, dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import type { AdsAccount } from '#/src/types/Workspace';
import type { CustomDimension } from '#/src/types/CustomDimension';
import { serverFetch } from '#/src/api/serverFetch';
import { getWorkspaceId } from '#/src/api/serverSessionWorkspace';
import {
  AdAccountsQueryKey,
  getAdAccountsQueryKey,
  getAdAccountsQueryUrl
} from '#/src/queries/useAdAccountsQuery';
import {
  CustomBreakdownsQueryKey,
  getCustomBreakdownsQueryKey,
  getCustomBreakdownsQueryUrl
} from '#/src/queries/useCustomDimensionsQuery';
import { PageContent } from './content';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const queryClient = getQueryClient();

  const workspaceId = await getWorkspaceId();

  workspaceId &&
    (await Promise.all([
      // ad accounts data
      queryClient.prefetchQuery<AdsAccount[], AxiosError, AdsAccount[], AdAccountsQueryKey>({
        queryKey: getAdAccountsQueryKey(workspaceId),
        queryFn: ({ queryKey }) =>
          serverFetch(getAdAccountsQueryUrl(queryKey[1]), {
            init: { next: { revalidate: 60 * 10 } }
          })
      }),
      // custom breakdowns data
      queryClient.prefetchQuery<
        CustomDimension[],
        DefaultError,
        CustomDimension[],
        CustomBreakdownsQueryKey
      >({
        queryKey: getCustomBreakdownsQueryKey(workspaceId),
        queryFn: ({ queryKey }) =>
          serverFetch(getCustomBreakdownsQueryUrl(queryKey[1]), {
            init: { next: { revalidate: 60 * 10 } }
          })
      })
    ]));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PageContent />
    </HydrationBoundary>
  );
}
