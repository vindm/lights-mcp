import { DefaultError, HydrationBoundary, dehydrate } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import type { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import React from 'react';
import { serverFetch } from '#/src/api/serverFetch';
import { getSessionWorkspace } from '#/src/api/session/workspace';
import {
  AdAccountsQueryKey,
  getAdAccountsQueryKey,
  getAdAccountsQueryUrl
} from '#/src/queries/useAdAccountsQuery';
import {
  ContentItemByPublicKeyQueryKey,
  getContentItemByPublicKeyQueryKey,
  getContentItemByPublicKeyQueryUrl
} from '#/src/queries/useContentItemByPublicKeyQuery';
import {
  ModelFieldsQueryKey,
  getModelFieldsQueryKey,
  getModelFieldsQueryResult,
  getModelFieldsQueryUrl
} from '#/src/queries/useModelFieldsQuery';
import { AdsAccount } from '#/src/types/AdsAccount';
import type { ContentItemByPublicKey } from '#/src/types/ContentItem';
import type { ModelField } from '#/src/types/ModelField';
import { getQueryClient } from '#/src/utils/getQueryClient';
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
    title: [res?.item?.name, previousTitle].filter(Boolean).join(' | '),
    description: res?.item?.description,
    openGraph: { images: `https://app.superads.ai/api/og/${id}/${res?.item?.updatedAt}` }
  };
}

export default async function PublicReportPage(props: PageProps) {
  const queryClient = getQueryClient();
  const key = props.params.key;

  let publicReportData = null;

  const { workspace } = await getSessionWorkspace(queryClient);

  if (workspace) {
    // ad accounts
    await queryClient.prefetchQuery<AdsAccount[], AxiosError, AdsAccount[], AdAccountsQueryKey>({
      queryKey: getAdAccountsQueryKey(workspace.id),
      queryFn: ({ queryKey }) => serverFetch(getAdAccountsQueryUrl(queryKey[1]))
    });
  }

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

  if (!publicReportData) {
    notFound();
  }

  if (publicReportData) {
    const { adAccount } = publicReportData;

    await Promise.all([
      // model fields
      adAccount &&
        queryClient.fetchQuery<ModelField[], DefaultError, ModelField[], ModelFieldsQueryKey>({
          queryKey: getModelFieldsQueryKey(adAccount.id),
          queryFn: ({ queryKey }) =>
            serverFetch(getModelFieldsQueryUrl(queryKey[1]), {
              onSuccess: getModelFieldsQueryResult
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
