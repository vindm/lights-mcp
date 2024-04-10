import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import React from 'react';
import { serverFetch } from '#/src/api/serverFetch';
import { WithUserAuthRequired } from '#/src/api/session/user';
import { getSessionWorkspace } from '#/src/api/session/workspace';
import SelectWorkspaceScreen from '#/src/components/auth/steps/SelectWorkspaceScreen';
import PageLayout from '#/src/components/Page/PageLayout/PageLayout';
import {
  AdAccountsQueryKey,
  getAdAccountsQueryKey,
  getAdAccountsQueryUrl
} from '#/src/queries/useAdAccountsQuery';
import { AdsAccount } from '#/src/types/Workspace';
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
          {props.children}
        </PageLayout>
      ) : (
        <SelectWorkspaceScreen />
      )}
    </HydrationBoundary>
  );
});

export default SettingsLayout;
