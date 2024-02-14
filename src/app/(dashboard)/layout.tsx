import React from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import type { AxiosError } from 'axios';
import { getCurrentUser } from '@aws-amplify/auth/server';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { runWithAmplifyServerContext } from '#/src/utils/amplifyServerUtils';
import getQueryClient from '#/src/utils/getQueryClient';
import type { ContentItem } from '#/src/types/ContentItem';
import { serverFetch } from '#/src/api/serverFetch';
import {
  ContentItemsQueryKey,
  getContentItemsQueryKey,
  getContentItemsQueryUrl
} from '#/src/queries/useContentItemsQuery';
import { getServerSessionWorkspace, getWorkspaceId } from '#/src/api/serverSessionWorkspace';
import PageLayout from '#/src/components/Page/PageLayout';
import SelectWorkspaceScreen from '#/src/components/workspace/SelectWorkspaceScreen';
import { SidebarMenu } from './menu';

interface LayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';

export default async function Layout(props: LayoutProps) {
  const queryClient = getQueryClient();

  try {
    await runWithAmplifyServerContext({
      nextServerContext: { cookies },
      operation: (contextSpec) => getCurrentUser(contextSpec)
    });
  } catch (error) {
    console.error(error);
    return redirect('/login');
  }

  const { workspace } = await getServerSessionWorkspace(queryClient);

  if (workspace) {
    // content items
    await queryClient.prefetchQuery<ContentItem[], AxiosError, ContentItem[], ContentItemsQueryKey>(
      {
        queryKey: getContentItemsQueryKey(workspace.id),
        queryFn: ({ queryKey }) =>
          serverFetch(getContentItemsQueryUrl(queryKey[1]), {
            init: { next: { revalidate: 60 * 10 } }
          })
      }
    );
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {workspace ? (
        <PageLayout desktopSidebar={<SidebarMenu />}>{props.children}</PageLayout>
      ) : (
        <SelectWorkspaceScreen />
      )}
    </HydrationBoundary>
  );
}
