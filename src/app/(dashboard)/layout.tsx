import React, { Suspense } from 'react';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import { WithUserAuthRequired } from '#/src/api/session/user';
import { getSessionWorkspace } from '#/src/api/session/workspace';
import SelectWorkspaceScreen from '#/src/components/workspace/SelectWorkspaceScreen';
import PageLayout from '#/src/components/Page/PageLayout';
import { PageFallback } from '#/src/components/Page/PageFallback';
import { SidebarMenu } from './menu';

interface LayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';

const DashboardLayout = WithUserAuthRequired(async (props: LayoutProps) => {
  const queryClient = getQueryClient();
  const { workspace } = await getSessionWorkspace(queryClient);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {workspace ? (
        <PageLayout desktopSidebar={<SidebarMenu />}>{props.children}</PageLayout>
      ) : (
        <SelectWorkspaceScreen />
      )}
    </HydrationBoundary>
  );
});

const Layout = async (props: LayoutProps) => {
  return (
    <Suspense
      fallback={
        <PageLayout desktopSidebar={<SidebarMenu />}>
          <PageFallback />
        </PageLayout>
      }
    >
      <DashboardLayout {...props} />
    </Suspense>
  );
};

export default Layout;
