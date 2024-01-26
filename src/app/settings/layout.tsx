import React from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@aws-amplify/auth/server';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import { runWithAmplifyServerContext } from '#/src/utils/amplifyServerUtils';
import { getWorkspace } from '#/src/components/workspace/WorkspaceGate';
import Page from '#/src/components/Page/Page';
import { SettingsSidebarMenu } from '#/src/app/settings/menu';
import SelectWorkspaceScreen from '#/src/components/workspace/SelectWorkspaceScreen';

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
  const { workspace } = await getWorkspace(queryClient);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {workspace ? (
        <Page desktopSidebar={<SettingsSidebarMenu />} withFrom>
          {props.children}
        </Page>
      ) : (
        <SelectWorkspaceScreen />
      )}
    </HydrationBoundary>
  );
}
