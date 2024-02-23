import React, { Suspense } from 'react';
import { DefaultError, dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import type { CustomDimension } from '#/src/types/CustomDimension';
import { serverFetch } from '#/src/api/serverFetch';
import { getSessionWorkspaceId } from '#/src/api/session/workspace';
import {
  CustomBreakdownsQueryKey,
  getCustomBreakdownsQueryKey,
  getCustomBreakdownsQueryUrl
} from '#/src/queries/useCustomDimensionsQuery';
import { PageFallback } from '#/src/components/Page/PageFallback';
import { PageContent } from './content';

export const dynamic = 'force-dynamic';

async function DimensionsPage() {
  const queryClient = getQueryClient();

  const workspaceId = await getSessionWorkspaceId();

  if (workspaceId) {
    await Promise.all([
      // custom breakdowns data
      queryClient.prefetchQuery<
        CustomDimension[],
        DefaultError,
        CustomDimension[],
        CustomBreakdownsQueryKey
      >({
        queryKey: getCustomBreakdownsQueryKey(workspaceId),
        queryFn: ({ queryKey }) => serverFetch(getCustomBreakdownsQueryUrl(queryKey[1]))
      })
    ]);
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
      <DimensionsPage />
    </Suspense>
  );
}
