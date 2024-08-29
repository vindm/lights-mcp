import { DefaultError, HydrationBoundary, dehydrate } from '@tanstack/react-query';
import type { Metadata, ResolvingMetadata } from 'next';
import { redirect } from 'next/navigation';
import React from 'react';
import { serverFetch } from '#/src/api/serverFetch';
import { getSessionWorkspace } from '#/src/api/session/workspace';
import {
  ContentItemQueryKey,
  getContentItemQueryKey,
  getContentItemQueryUrl
} from '#/src/queries/useContentItemQuery';
import {
  ModelFieldsQueryKey,
  getModelFieldsQueryKey,
  getModelFieldsQueryResult,
  getModelFieldsQueryUrl
} from '#/src/queries/useModelFieldsQuery';
import type { ContentItem } from '#/src/types/ContentItem';
import type { ModelField } from '#/src/types/ModelField';
import { getQueryClient } from '#/src/utils/getQueryClient';
import { DashboardReport } from './content';

type PageProps = {
  params: {
    uuid: string;
  };
};

export const dynamic = 'force-dynamic';

// export async function generateMetadata(
//   { params }: PageProps,
//   parent: ResolvingMetadata
// ): Promise<Metadata> {
//   const id = params.uuid;
//
//   const previousTitle = (await parent).title?.absolute || '';
//   let report;
//
//   try {
//     report = await serverFetch(getContentItemQueryUrl(id));
//   } catch (e) {
//     console.error(e);
//   }
//
//   return {
//     title: [report?.name, previousTitle].filter(Boolean).join(' | ')
//   };
// }

export default async function DashboardReportPage(props: PageProps) {
  const queryClient = getQueryClient();
  // const { workspace } = await getSessionWorkspace(queryClient);

  let report;

  // try {
  //   // report data
  //   report = await queryClient.fetchQuery<
  //     ContentItem,
  //     DefaultError,
  //     ContentItem,
  //     ContentItemQueryKey
  //   >({
  //     queryKey: getContentItemQueryKey(props.params.uuid),
  //     queryFn: ({ queryKey }) => serverFetch(getContentItemQueryUrl(queryKey[1]))
  //   });
  // } catch (e) {
  //   console.error('[ERROR] Failed to fetch server session data');
  // }

  if (report) {
    const adsAccountId = report.specs?.config.adsAccountId;

    // // redirect to homepage if workspace's and report's adsAccountId do not match
    // if (
    //   report.specs?.config &&
    //   (!adsAccountId || workspace?.adsAccount.every((acc) => acc.id !== adsAccountId))
    // ) {
    //   return redirect('/');
    // }

    await Promise.all([
      // model fields
      adsAccountId &&
        queryClient.prefetchQuery<ModelField[], DefaultError, ModelField[], ModelFieldsQueryKey>({
          queryKey: getModelFieldsQueryKey(adsAccountId),
          queryFn: ({ queryKey }) =>
            serverFetch(getModelFieldsQueryUrl(queryKey[1]), {
              onSuccess: getModelFieldsQueryResult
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
