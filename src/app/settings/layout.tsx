import React, { Suspense } from 'react';
import { AxiosError } from 'axios/index';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '#/src/utils/getQueryClient';
import { getSessionWorkspace } from '#/src/api/session/workspace';
import { WithUserAuthRequired } from '#/src/api/session/user';
import { serverFetch } from '#/src/api/serverFetch';
import PageLayout from '#/src/components/Page/PageLayout/PageLayout';
import { PageFallback } from '#/src/components/Page/PageFallback';
import SelectWorkspaceScreen from '#/src/components/workspace/SelectWorkspaceScreen';
import { AdsAccount } from '#/src/types/Workspace';
import {
  AdAccountsQueryKey,
  getAdAccountsQueryKey,
  getAdAccountsQueryUrl
} from '#/src/queries/useAdAccountsQuery';
import { SettingsSidebarMenu } from './menu';

interface LayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';

const SettingsLayout = WithUserAuthRequired(async (props: LayoutProps) => {
  const queryClient = getQueryClient();
  const { workspace } = await getSessionWorkspace(queryClient);

  if (workspace) {
    await Promise.all([
      // ad accounts data
      queryClient.prefetchQuery<AdsAccount[], AxiosError, AdsAccount[], AdAccountsQueryKey>({
        queryKey: getAdAccountsQueryKey(workspace.id),
        queryFn: () => serverFetch(getAdAccountsQueryUrl(workspace.id))
      })
    ]);
  }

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

const Layout = async (props: LayoutProps) => {
  return (
    <Suspense
      fallback={
        <PageLayout desktopSidebar={<SettingsSidebarMenu />} withFrom>
          <PageFallback />
        </PageLayout>
      }
    >
      <SettingsLayout {...props} />
    </Suspense>
  );
};

export default Layout;
