import React from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@aws-amplify/auth/server';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { runWithAmplifyServerContext } from '#/src/utils/amplifyServerUtils';
import { fetchApi } from '#/src/api/fetchApi';
import {
  getContentItemsQueryKey,
  getContentItemsQueryUrl
} from '#/src/queries/useContentItemsQuery';
import { getAdAccountsQueryKey, getAdAccountsQueryUrl } from '#/src/queries/useAdAccountsQuery';
import { getWorkspace } from '#/src/components/workspace/WorkspaceGate';
import Page from '#/src/components/Page/Page';
import SelectWorkspaceScreen from '#/src/components/workspace/SelectWorkspaceScreen';
import getQueryClient from '#/src/utils/getQueryClient';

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

  const { workspace } = await getWorkspace(queryClient);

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
      {workspace ? <Page>{props.children}</Page> : <SelectWorkspaceScreen />}
    </HydrationBoundary>
  );
}
