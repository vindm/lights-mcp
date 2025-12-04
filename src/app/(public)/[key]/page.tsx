import { DefaultError, HydrationBoundary, dehydrate } from '@tanstack/react-query';
import type { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import React from 'react';
import {
  ContentItemByPublicKeyQueryKey,
  getContentItemByPublicKeyQueryKey,
  getContentItemByPublicKeyQueryUrl,
  isPublicKeyValid
} from '#/packages/content-item/queries/useContentItemByPublicKeyQuery';
import type { ContentItemByPublicKey } from '#/packages/content-item/types/ContentItem';
import { isFolderContentItem } from '#/packages/content-item/utils/type';
import { CreatedWithSuperAds } from '#/src/components/Page/PageLayout/CreatedWithSuperAds';
import { serverFetch } from '#/src/libs/api/serverFetch';
import { getQueryClient } from '#/src/libs/queryClient/getQueryClient';
import { PublicBoard } from './board';
import { PublicReport } from './report';

type PageProps = {
  params: Promise<{
    key: string;
    pid: string;
  }>;
  searchParams: Promise<{
    export: string;
  }>;
};

export const dynamic = 'force-dynamic';

export async function generateMetadata(
  props: PageProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const params = await props?.params;
  const id = params?.key;

  if (!isPublicKeyValid(id)) {
    return {};
  }

  const previousTitle = (await parent)?.title?.absolute || '';
  const res: ContentItemByPublicKey = await serverFetch(getContentItemByPublicKeyQueryUrl(id));

  return {
    title: [res?.item?.name, previousTitle].filter(Boolean).join(' | '),
    description: res?.item?.description,
    openGraph: { images: `https://app.superads.ai/api/og/${id}/${res?.item?.updatedAt}` }
  };
}

export default async function PublicReportPage(props: PageProps) {
  const queryClient = getQueryClient();
  const key = (await props.params).key;
  const isExport = (await props.searchParams).export === '1';

  let publicReportData = null;

  try {
    if (isPublicKeyValid(key)) {
      publicReportData = await queryClient.fetchQuery<
        ContentItemByPublicKey,
        DefaultError,
        ContentItemByPublicKey,
        ContentItemByPublicKeyQueryKey
      >({
        queryKey: getContentItemByPublicKeyQueryKey(key),
        queryFn: ({ queryKey }) => serverFetch(getContentItemByPublicKeyQueryUrl(queryKey[1]))
      });
    }
  } catch (e) {
    console.error('[ERROR] Failed to fetch public report data');
  }

  if (!publicReportData || !publicReportData?.item?.published) {
    return notFound();
  }

  const isWhiteLabel = Boolean(publicReportData.workspaceName);

  const isBoard = isFolderContentItem(publicReportData.item);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {isBoard ? (
        <PublicBoard publicChildren={publicReportData?.publicChildren} uuid={key} />
      ) : (
        <PublicReport isExport={isExport} uuid={key} />
      )}
      {!isExport && !isWhiteLabel && <CreatedWithSuperAds showIfScroll />}
    </HydrationBoundary>
  );
}
