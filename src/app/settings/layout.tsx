import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import React from 'react';
import { Tab, TabList, Tabs } from '#/packages/ui';
import { WithUserAuthRequired } from '#/src/api/session/user';
import { getSessionWorkspace } from '#/src/api/session/workspace';
import Content from '#/src/app/settings/content';
import SelectWorkspaceScreen from '#/src/components/auth/steps/SelectWorkspaceScreen';
import { PageHeader } from '#/src/components/Page/PageHeader';
import PageLayout from '#/src/components/Page/PageLayout/PageLayout';
import getQueryClient from '#/src/utils/getQueryClient';
import { SettingsSidebarMenu } from './menu';

interface LayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';

const PAGES = {
  account: {
    id: 'account',
    path: '/account'
  }
};

const SettingsLayout = WithUserAuthRequired(async (props: LayoutProps) => {
  const queryClient = getQueryClient();
  const { workspace, workspaces } = await getSessionWorkspace(queryClient);

  console.log(props);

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
});

export default SettingsLayout;
