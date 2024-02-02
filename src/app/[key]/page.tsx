import React from 'react';
import { DefaultError, dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import { serverFetch } from '#/src/api/serverFetch';
import {
  getWorkspaceQueryKey,
  getWorkspaceQueryUrl,
  WorkspaceQueryKey
} from '#/src/queries/useWorkspaceQuery';
import {
  getModelFieldsQueryKey,
  getModelFieldsQueryUrl,
  ModelFieldsQueryKey
} from '#/src/queries/useModelFieldsQuery';
import {
  AdBreakdownResultQueryKey,
  getAdBreakdownResultQueryKey
} from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKey';
import { ModelField } from '#/src/types/ModelField';
import { Workspace } from '#/src/types/Workspace';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import type { ContentItemByPublicKey } from '#/src/types/ContentItem';
import { ChartType } from '#/src/types/ChartType';
import {
  ContentItemByPublicKeyQueryKey,
  getContentItemByPublicKeyQueryKey,
  getContentItemByPublicKeyQueryUrl
} from '#/src/queries/useContentItemByPublicKeyQuery';
import { getAdBreakdownResultQueryUrlByPublicKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrlByPublicKey';
import { initModelSpecs } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import { PublicReport } from './report';
import { getAdBreakdownResultQueryKeyByPublicKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKeyByPublicKey';

export const dynamic = 'force-dynamic';

export default async function PublicReportPage(props: any) {
  const queryClient = getQueryClient();
  const key = props.params.key;

  const result = await queryClient.fetchQuery<
    ContentItemByPublicKey,
    DefaultError,
    ContentItemByPublicKey,
    ContentItemByPublicKeyQueryKey
  >({
    queryKey: getContentItemByPublicKeyQueryKey(key),
    queryFn: ({ queryKey }) => serverFetch(getContentItemByPublicKeyQueryUrl(queryKey[1]))
  });

  if (result) {
    const { item: report, adAccount } = result;

    const workspace = await queryClient.fetchQuery<
      Workspace,
      DefaultError,
      Workspace,
      WorkspaceQueryKey
    >({
      queryKey: getWorkspaceQueryKey(report.workspaceId),
      queryFn: ({ queryKey }) => serverFetch(getWorkspaceQueryUrl(queryKey[1]))
    });

    const specs = initModelSpecs(report.specs, workspace || undefined);

    await Promise.all([
      // model fields
      adAccount &&
        queryClient.prefetchQuery<ModelField[], DefaultError, ModelField[], ModelFieldsQueryKey>({
          queryKey: getModelFieldsQueryKey(adAccount.id),
          queryFn: ({ queryKey }) => serverFetch(getModelFieldsQueryUrl(queryKey[1]))
        }),
      // table data
      report.specs &&
        queryClient.prefetchQuery<
          AdBreakdownResult,
          DefaultError,
          AdBreakdownResult,
          AdBreakdownResultQueryKey
        >({
          queryKey: getAdBreakdownResultQueryKeyByPublicKey(key, specs, ChartType.TABLE),
          queryFn: ({ queryKey }) =>
            serverFetch(getAdBreakdownResultQueryUrlByPublicKey(queryKey[1], queryKey[2])).then(
              (res) => {
                if (res?.status === 'NOT_SET') {
                  throw new Error('Report is not ready');
                }

                return res;
              }
            )
        }),
      // visualization data
      report.specs &&
        queryClient.prefetchQuery<
          AdBreakdownResult,
          DefaultError,
          AdBreakdownResult,
          AdBreakdownResultQueryKey
        >({
          queryKey: getAdBreakdownResultQueryKeyByPublicKey(key, specs),
          queryFn: ({ queryKey }) =>
            serverFetch(getAdBreakdownResultQueryUrlByPublicKey(queryKey[1], queryKey[2])).then(
              (res) => {
                if (res?.status === 'NOT_SET') {
                  throw new Error('Report is not ready');
                }

                return res;
              }
            )
        })
    ]);
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PublicReport {...props} />
    </HydrationBoundary>
  );
}
