import { DefaultError, HydrationBoundary, dehydrate } from '@tanstack/react-query';
import { notFound } from 'next/navigation';
import React from 'react';
import {
  PublicAdPreviewQueryKey,
  PublicAdPreviewResponse,
  getPublicAdPreviewQueryKey,
  getPublicAdPreviewQueryUrl
} from '#/packages/content-item/types/PublicAdPreview';
import { Content } from '#/src/app/(public)/ads/[key]/content';
import { serverFetch } from '#/src/libs/api/serverFetch';
import { getQueryClient } from '#/src/libs/queryClient/getQueryClient';
import { fetchSessionWorkspace } from '#/src/libs/session/workspace/fetchSessionWorkspace';

type PageProps = {
  params: Promise<{
    key: string;
    pid: string;
  }>;
};

export const dynamic = 'force-dynamic';

export default async function AdPage(props: PageProps) {
  const queryClient = getQueryClient();
  const hash = (await props.params).key;
  const { data: workspace } = await fetchSessionWorkspace(queryClient);

  try {
    const [publicAdPreview] = await queryClient.fetchQuery<
      PublicAdPreviewResponse,
      DefaultError,
      PublicAdPreviewResponse,
      PublicAdPreviewQueryKey
    >({
      queryKey: getPublicAdPreviewQueryKey(hash),
      queryFn: ({ queryKey }) => serverFetch(getPublicAdPreviewQueryUrl(queryKey[1]))
    });

    if (!publicAdPreview) {
      return notFound();
    }

    return (
      <HydrationBoundary state={dehydrate(queryClient)}>
        <Content
          adId={publicAdPreview.adId}
          assets={[publicAdPreview]}
          ad={publicAdPreview}
          workspaceId={workspace?.id}
        />
      </HydrationBoundary>
    );
  } catch (e) {
    console.error('[ERROR] Failed to fetch public report data', e);

    return notFound();
  }
}
