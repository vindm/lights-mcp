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
import { getModelFieldsQueryKey, getModelFieldsQueryUrl } from '#/src/queries/useModelFieldsQuery';
import { getServerSession } from '#/src/api/serverSession';
import { initModelSpecs } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { getAdBreakdownResultQueryKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKey';
import { ChartType } from '#/src/types/ChartType';
import { getAdBreakdownResultQueryUrl } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrl';
import { ContentItem } from '#/src/types/ContentItem';

export const dynamic = 'force-dynamic';

export default async function PublicReportPage(props) {
  const queryClient = getQueryClient();

  const report = await queryClient.fetchQuery({
    queryKey: getContentItemByPublicKeyQueryKey(props.params.key),
    queryFn: ({ queryKey }) => serverFetch(getContentItemByPublicKeyQueryUrl(queryKey[1]))
  });

  if (report) {
    const workspace = await queryClient.fetchQuery({
      queryKey: getWorkspaceQueryKey(report.item.workspaceId),
      queryFn: ({ queryKey }) => serverFetch(getWorkspaceQueryUrl(queryKey[1]))
    });

    const specs = initModelSpecs(report.item.specs, workspace || undefined);

    await Promise.all([
      // model fields
      specs.config.adsAccountId &&
        queryClient.prefetchQuery({
          queryKey: getModelFieldsQueryKey(specs.config.adsAccountId),
          queryFn: ({ queryKey }) => serverFetch(getModelFieldsQueryUrl(queryKey[1]))
        }),
      // table data
      report.item.specs &&
        queryClient.prefetchQuery<AdBreakdownResult>({
          queryKey: getAdBreakdownResultQueryKey(report.item.id, specs, ChartType.TABLE),
          queryFn: ({ queryKey }) =>
            serverFetch(
              getAdBreakdownResultQueryUrl(
                queryKey[1] as ContentItem['id'],
                queryKey[2] as ChartType
              )
            ).then((res) => {
              if (res?.status === 'NOT_SET') {
                throw new Error('Report is not ready');
              }

              return res;
            })
        }),
      // visualization data
      report.item.specs &&
        queryClient.prefetchQuery<AdBreakdownResult>({
          queryKey: getAdBreakdownResultQueryKey(report.item.id, specs),
          queryFn: ({ queryKey }) =>
            serverFetch(
              getAdBreakdownResultQueryUrl(
                queryKey[1] as ContentItem['id'],
                queryKey[2] as ChartType
              )
            ).then((res) => {
              if (res?.status === 'NOT_SET') {
                throw new Error('Report is not ready');
              }

              return res;
            })
        })
    ]);
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PublicReport {...props} />
    </HydrationBoundary>
  );
}
