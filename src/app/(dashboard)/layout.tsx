import React from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@aws-amplify/auth/server';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { runWithAmplifyServerContext } from '#/src/utils/amplifyServerUtils';
import getQueryClient from '#/src/utils/getQueryClient';
import { fetchApi } from '#/src/api/fetchApi';
import {
  getContentItemsQueryKey,
  getContentItemsQueryUrl
} from '#/src/queries/useContentItemsQuery';
import { getAdAccountsQueryKey, getAdAccountsQueryUrl } from '#/src/queries/useAdAccountsQuery';
import { getServerSession } from '#/src/api/serverSession';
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

  const { workspace } = await getServerSession(queryClient);

  if (workspace) {
    await Promise.all([
      queryClient.prefetchQuery({
        queryKey: getContentItemsQueryKey(workspace.id),
        queryFn: () => fetchApi(getContentItemsQueryUrl(workspace.id)).then((res) => res.json())
      }),
      queryClient.prefetchQuery({
        queryKey: getAdAccountsQueryKey(workspace.id),
        queryFn: () => fetchApi(getAdAccountsQueryUrl(workspace.id)).then((res) => res.json())
      })
    ]);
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
