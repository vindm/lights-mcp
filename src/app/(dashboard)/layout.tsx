import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import { cookies } from 'next/headers';
import React from 'react';
import { WithUserAuthRequired } from '#/src/api/session/user';
import { getSessionWorkspace } from '#/src/api/session/workspace';
import SelectWorkspaceScreen from '#/src/components/auth/steps/SelectWorkspaceScreen';
import PageLayout from '#/src/components/Page/PageLayout';
import { SidebarMenu } from '#/src/components/Page/PageLayout/DashboardSidebar/menu';
import { getQueryClient } from '#/src/utils/getQueryClient';

interface LayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';

const DashboardLayout = WithUserAuthRequired(async (props: LayoutProps) => {
  const queryClient = getQueryClient();

  const from = cookies().get('utm_from')?.value;

  const { workspace } = await getSessionWorkspace(queryClient);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {workspace ? (
        <PageLayout desktopSidebar={<SidebarMenu />}>{props.children}</PageLayout>
      ) : (
        <SelectWorkspaceScreen from={from} />
      )}
    </HydrationBoundary>
  );
});

export default DashboardLayout;
