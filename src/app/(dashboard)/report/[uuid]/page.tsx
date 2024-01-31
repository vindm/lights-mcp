import React from 'react';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import { serverFetch } from '#/src/api/serverFetch';
import { getServerSession } from '#/src/api/serverSession';
import { getContentItemQueryKey, getContentItemQueryUrl } from '#/src/queries/useContentItemQuery';
import { getModelFieldsQueryKey, getModelFieldsQueryUrl } from '#/src/queries/useModelFieldsQuery';
import { ChartType } from '#/src/types/ChartType';
import type { ContentItem } from '#/src/types/ContentItem';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { getAdBreakdownResultQueryUrl } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrl';
import { getAdBreakdownResultQueryKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKey';
import { initModelSpecs } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import { DashboardReport } from './report';

type PageProps = {
  params: {
    uuid: string;
  };
};

export const dynamic = 'force-dynamic';

export default async function DashboardReportPage(props: PageProps) {
  const queryClient = getQueryClient();

  // report data
  const report = await queryClient.fetchQuery({
    queryKey: getContentItemQueryKey(props.params.uuid),
    queryFn: ({ queryKey }) => serverFetch(getContentItemQueryUrl(queryKey[1]))
  });

  if (report) {
    const { workspace } = await getServerSession(queryClient);
    const specs = initModelSpecs(report.specs, workspace || undefined);

    await Promise.all([
      // model fields
      specs.config.adsAccountId &&
        queryClient.prefetchQuery({
          queryKey: getModelFieldsQueryKey(specs.config.adsAccountId),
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
      <DashboardReport {...props} />
    </HydrationBoundary>
  );
}
