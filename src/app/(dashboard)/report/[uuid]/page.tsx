import React from 'react';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import { fetchApi } from '#/src/api/fetchApi';
import { getContentItemQueryKey, getContentItemQueryUrl } from '#/src/queries/useContentItemQuery';
import { getModelFieldsQueryKey, getModelFieldsQueryUrl } from '#/src/queries/useModelFieldsQuery';
import { DashboardReport } from './report';

type PageProps = {
  params: {
    uuid: string;
  };
};

export const dynamic = 'force-dynamic';

export default async function DashboardReportPage(props: PageProps) {
  const queryClient = getQueryClient();

  const report = await queryClient.fetchQuery({
    queryKey: getContentItemQueryKey(props.params.uuid),
    queryFn: ({ queryKey }) =>
      fetchApi(getContentItemQueryUrl(queryKey[1])).then((res) => res.json())
  });

  if (report?.specs?.adsAccountId) {
    await queryClient.prefetchQuery({
      queryKey: getModelFieldsQueryKey(report.specs.adsAccountId),
      queryFn: ({ queryKey }) =>
        fetchApi(getModelFieldsQueryUrl(queryKey[1])).then((res) => res.json())
    });
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <DashboardReport {...props} />
    </HydrationBoundary>
  );
}
