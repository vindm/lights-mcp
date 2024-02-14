import React from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@aws-amplify/auth/server';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import { runWithAmplifyServerContext } from '#/src/utils/amplifyServerUtils';
import { getServerSessionWorkspace } from '#/src/api/serverSessionWorkspace';
import PageLayout from '#/src/components/Page/PageLayout/PageLayout';
import SelectWorkspaceScreen from '#/src/components/workspace/SelectWorkspaceScreen';
import { SettingsSidebarMenu } from './menu';

interface LayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';

export default async function Layout(props: LayoutProps) {
  try {
    await runWithAmplifyServerContext({
      nextServerContext: { cookies },
      operation: (contextSpec) => getCurrentUser(contextSpec)
    });
  } catch (error) {
    console.error(error);
    redirect('/login');
  }

  const queryClient = getQueryClient();
  const { workspace } = await getServerSessionWorkspace(queryClient);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {workspace ? (
        <PageLayout desktopSidebar={<SettingsSidebarMenu />} withFrom>
          {props.children}
        </PageLayout>
      ) : (
        <SelectWorkspaceScreen />
      )}
    </HydrationBoundary>
  );
}
