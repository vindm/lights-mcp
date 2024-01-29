import React from 'react';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import { serverFetch } from '#/src/api/serverFetch';
import { getWorkspaceQueryKey, getWorkspaceQueryUrl } from '#/src/queries/useWorkspaceQuery';
import {
  getContentItemByPublicKeyQueryKey,
  getContentItemByPublicKeyQueryUrl
} from '#/src/queries/useContentItemQuery';
import { PublicReport } from './report';

export const dynamic = 'force-dynamic';

export default async function PublicReportPage(props) {
  const queryClient = getQueryClient();

  const report = await queryClient.fetchQuery({
    queryKey: getContentItemByPublicKeyQueryKey(props.params.key),
    queryFn: ({ queryKey }) => serverFetch(getContentItemByPublicKeyQueryUrl(queryKey[1]))
  });

  if (report?.item?.workspaceId) {
    await queryClient.prefetchQuery({
      queryKey: getWorkspaceQueryKey(report.item.workspaceId),
      queryFn: ({ queryKey }) => serverFetch(getWorkspaceQueryUrl(queryKey[1]))
    });
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PublicReport {...props} />
    </HydrationBoundary>
  );
}
