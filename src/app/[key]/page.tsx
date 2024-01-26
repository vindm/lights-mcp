import React from 'react';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import { fetchApi } from '#/src/api/fetchApi';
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
    queryFn: ({ queryKey }) =>
      fetchApi(getContentItemByPublicKeyQueryUrl(queryKey[1])).then((res) => res.json())
  });

  if (report?.item?.workspaceId) {
    await queryClient.prefetchQuery({
      queryKey: getWorkspaceQueryKey(report.item.workspaceId),
      queryFn: ({ queryKey }) =>
        fetchApi(getWorkspaceQueryUrl(queryKey[1])).then((res) => res.json())
    });
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PublicReport {...props} />
    </HydrationBoundary>
  );
}
