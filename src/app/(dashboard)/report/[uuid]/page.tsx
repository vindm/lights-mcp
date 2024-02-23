import React, { Suspense } from 'react';
import type { Metadata, ResolvingMetadata } from 'next';
import { DefaultError, dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import { serverFetch } from '#/src/api/serverFetch';
import {
  ContentItemQueryKey,
  getContentItemQueryKey,
  getContentItemQueryUrl
} from '#/src/queries/useContentItemQuery';
import {
  getModelFieldsQueryKey,
  getModelFieldsQueryUrl,
  ModelFieldsQueryKey
} from '#/src/queries/useModelFieldsQuery';
import type { ModelField } from '#/src/types/ModelField';
import type { ContentItem } from '#/src/types/ContentItem';
import { DashboardReport, DashboardReportContent } from './content';

type PageProps = {
  params: {
    uuid: string;
  };
};

export const dynamic = 'force-dynamic';

export async function generateMetadata(
  { params }: PageProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const id = params.uuid;

  const previousTitle = (await parent).title?.absolute || '';
  const report: ContentItem = await serverFetch(getContentItemQueryUrl(id));

  return {
    title: [report.name, previousTitle].filter(Boolean).join(' | ')
  };
}

async function DashboardReportPage(props: PageProps) {
  const queryClient = getQueryClient();

  let report;

  try {
    // report data
    report = await queryClient.fetchQuery<
      ContentItem,
      DefaultError,
      ContentItem,
      ContentItemQueryKey
    >({
      queryKey: getContentItemQueryKey(props.params.uuid),
      queryFn: ({ queryKey }) => serverFetch(getContentItemQueryUrl(queryKey[1]))
    });
  } catch (e) {
    console.error('[ERROR] Failed to fetch server session data');
  }

  if (report) {
    const adsAccountId = report.specs?.config.adsAccountId;

    await Promise.all([
      // model fields
      adsAccountId &&
        queryClient.prefetchQuery<ModelField[], DefaultError, ModelField[], ModelFieldsQueryKey>({
          queryKey: getModelFieldsQueryKey(adsAccountId),
          queryFn: ({ queryKey }) => serverFetch(getModelFieldsQueryUrl(queryKey[1]))
        })
    ]);
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <DashboardReport {...props} />
    </HydrationBoundary>
  );
}

export default async function Page(props: PageProps) {
  return (
    <Suspense fallback={<DashboardReportContent isLoading={true} />}>
      <DashboardReportPage {...props} />
    </Suspense>
  );
}
