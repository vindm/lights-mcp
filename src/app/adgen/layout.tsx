import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import React from 'react';
import SelectWorkspaceScreen from '#/packages/authentication/components/steps/SelectWorkspaceScreen';
import { WithUserAuthRequired } from '#/src/api/session/WithUserAuthRequired';
import { getSessionWorkspace } from '#/src/api/session/workspace';
import PageLayout from '#/src/components/Page/PageLayout';
import { getQueryClient } from '#/src/utils/getQueryClient';
import { AdgenSidebarMenu } from './menu';

interface LayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';

const AdgenLayout = WithUserAuthRequired(async (props: LayoutProps) => {
  const queryClient = getQueryClient();
  const { data: workspace } = await getSessionWorkspace(queryClient);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {workspace ? (
        <PageLayout desktopSidebar={<AdgenSidebarMenu />} withFrom>
          {props.children}
        </PageLayout>
      ) : (
        <SelectWorkspaceScreen />
      )}
    </HydrationBoundary>
  );
});

export default AdgenLayout;
