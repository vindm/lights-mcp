import React from 'react';
import type { Metadata, ResolvingMetadata } from 'next';
import { DefaultError, dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import { serverFetch } from '#/src/api/serverFetch';
import { getServerSession } from '#/src/api/serverSession';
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
import { initModelSpecs } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import { DashboardReport } from './report';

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
  const report: ContentItem = await serverFetch(getContentItemQueryUrl(id), {
    init: { next: { revalidate: 30 } }
  });

  return {
    title: [report.name, previousTitle].filter(Boolean).join(' | ')
  };
}

export default async function DashboardReportPage(props: PageProps) {
  const queryClient = getQueryClient();

  // report data
  const report = await queryClient.fetchQuery<
    ContentItem,
    DefaultError,
    ContentItem,
    ContentItemQueryKey
  >({
    queryKey: getContentItemQueryKey(props.params.uuid),
    queryFn: ({ queryKey }) =>
      serverFetch(getContentItemQueryUrl(queryKey[1]), {
        init: { next: { revalidate: 30 } }
      })
  });

  if (report) {
    const { workspace } = await getServerSession(queryClient);
    const specs = initModelSpecs(report.specs, workspace || undefined);

    await Promise.all([
      // model fields
      specs.config.adsAccountId &&
        queryClient.prefetchQuery<ModelField[], DefaultError, ModelField[], ModelFieldsQueryKey>({
          queryKey: getModelFieldsQueryKey(specs.config.adsAccountId),
          queryFn: ({ queryKey }) =>
            serverFetch(getModelFieldsQueryUrl(queryKey[1]), {
              init: { next: { revalidate: 60 * 10 } }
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
