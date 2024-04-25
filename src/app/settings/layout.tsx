import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import React from 'react';
import { Tab, TabList, Tabs } from '#/packages/ui';
import { WithUserAuthRequired } from '#/src/api/session/user';
import { getSessionWorkspace } from '#/src/api/session/workspace';
import SelectWorkspaceScreen from '#/src/components/auth/steps/SelectWorkspaceScreen';
import { PageHeader } from '#/src/components/Page/PageHeader';
import PageLayout from '#/src/components/Page/PageLayout/PageLayout';
import getQueryClient from '#/src/utils/getQueryClient';
import { SettingsSidebarMenu } from './menu';

interface LayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';

const SettingsLayout = WithUserAuthRequired(async (props: LayoutProps) => {
  const queryClient = getQueryClient();
  const { workspace } = await getSessionWorkspace(queryClient);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {workspace ? (
        <PageLayout desktopSidebar={<SettingsSidebarMenu />} withFrom>
          <div>
            <PageHeader title={'Settings'} />
            <Tabs className={'border-b'}>
              <TabList>
                <Tab id={'account'}>Account</Tab>
                <Tab id={''}>Members</Tab>
                <Tab>Workspaces</Tab>
              </TabList>
            </Tabs>
            {props.children}
          </div>
        </PageLayout>
      ) : (
        <SelectWorkspaceScreen />
      )}
    </HydrationBoundary>
  );
});

export default SettingsLayout;
