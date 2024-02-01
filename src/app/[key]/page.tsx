import React from 'react';
import { DefaultError, dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import { serverFetch } from '#/src/api/serverFetch';
import { getWorkspaceQueryKey, getWorkspaceQueryUrl } from '#/src/queries/useWorkspaceQuery';
import { getModelFieldsQueryKey, getModelFieldsQueryUrl } from '#/src/queries/useModelFieldsQuery';
import { getAdBreakdownResultQueryKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKey';
import { getAdBreakdownResultQueryUrl } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrl';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import type { ContentItem, ContentItemByPublicKey } from '#/src/types/ContentItem';
import { ChartType } from '#/src/types/ChartType';
import {
  ContentItemByPublicKeyQueryKey,
  getContentItemByPublicKeyQueryKey,
  getContentItemByPublicKeyQueryUrl
} from '#/src/queries/useContentItemByPublicKeyQuery';
import { initModelSpecs } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import { PublicReport } from './report';

export const dynamic = 'force-dynamic';

export default async function PublicReportPage(props: any) {
  const queryClient = getQueryClient();

  const result = await queryClient.fetchQuery<
    ContentItemByPublicKey,
    DefaultError,
    ContentItemByPublicKey,
    ContentItemByPublicKeyQueryKey
  >({
    queryKey: getContentItemByPublicKeyQueryKey(props.params.key),
    queryFn: ({ queryKey }) => serverFetch(getContentItemByPublicKeyQueryUrl(queryKey[1]))
  });

  if (result) {
    const { item: report, adAccount } = result;

    const workspace = await queryClient.fetchQuery({
      queryKey: getWorkspaceQueryKey(report.workspaceId),
      queryFn: ({ queryKey }) => serverFetch(getWorkspaceQueryUrl(queryKey[1]))
    });

    const specs = initModelSpecs(report.specs, workspace || undefined);

    await Promise.all([
      // model fields
      adAccount &&
        queryClient.prefetchQuery({
          queryKey: getModelFieldsQueryKey(adAccount.id),
          queryFn: ({ queryKey }) => serverFetch(getModelFieldsQueryUrl(queryKey[1]))
        }),
      // table data
      report.specs &&
        queryClient.prefetchQuery<AdBreakdownResult>({
          queryKey: getAdBreakdownResultQueryKey(report.id, specs, ChartType.TABLE),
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
      report.specs &&
        queryClient.prefetchQuery<AdBreakdownResult>({
          queryKey: getAdBreakdownResultQueryKey(report.id, specs),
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
