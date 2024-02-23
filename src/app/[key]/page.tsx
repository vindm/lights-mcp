import React, { Suspense } from 'react';
import type { Metadata, ResolvingMetadata } from 'next';
import { DefaultError, dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import { serverFetch } from '#/src/api/serverFetch';
import {
  getModelFieldsQueryKey,
  getModelFieldsQueryUrl,
  ModelFieldsQueryKey
} from '#/src/queries/useModelFieldsQuery';
import type { ModelField } from '#/src/types/ModelField';
import type { ContentItemByPublicKey } from '#/src/types/ContentItem';
import {
  ContentItemByPublicKeyQueryKey,
  getContentItemByPublicKeyQueryKey,
  getContentItemByPublicKeyQueryUrl
} from '#/src/queries/useContentItemByPublicKeyQuery';
import { PublicReport } from './report';

type PageProps = {
  params: {
    key: string;
  };
};

export const dynamic = 'force-dynamic';

export async function generateMetadata(
  { params }: PageProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const id = params.key;

  const previousTitle = (await parent).title?.absolute || '';
  const res: ContentItemByPublicKey = await serverFetch(getContentItemByPublicKeyQueryUrl(id));

  return {
    title: [res.item.name, previousTitle].filter(Boolean).join(' | ')
  };
}

export default async function PublicReportPage(props: PageProps) {
  const queryClient = getQueryClient();
  const key = props.params.key;

  let publicReportData = null;

  try {
    publicReportData = await queryClient.fetchQuery<
      ContentItemByPublicKey,
      DefaultError,
      ContentItemByPublicKey,
      ContentItemByPublicKeyQueryKey
    >({
      queryKey: getContentItemByPublicKeyQueryKey(key),
      queryFn: ({ queryKey }) => serverFetch(getContentItemByPublicKeyQueryUrl(queryKey[1]))
    });
  } catch (e) {
    console.error('[ERROR] Failed to fetch public report data');
  }

  if (publicReportData) {
    const { adAccount } = publicReportData;

    await Promise.all([
      // model fields
      adAccount &&
        queryClient.prefetchQuery<ModelField[], DefaultError, ModelField[], ModelFieldsQueryKey>({
          queryKey: getModelFieldsQueryKey(adAccount.id),
          queryFn: ({ queryKey }) => serverFetch(getModelFieldsQueryUrl(queryKey[1]))
        })
    ]);
  }

  return (
    <Suspense fallback={'LOADING'}>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <PublicReport {...props} />
      </HydrationBoundary>
    </Suspense>
  );
}
