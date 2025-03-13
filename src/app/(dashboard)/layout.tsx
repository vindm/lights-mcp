import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import { cookies } from 'next/headers';
import React from 'react';
import SelectWorkspaceScreen from '#/packages/authentication/components/steps/SelectWorkspaceScreen';
import { getContentItems } from '#/src/api/session/contentItems';
import { getSessionSubscription } from '#/src/api/session/subscription';
import { getSessionUser } from '#/src/api/session/user';
import { WithUserAuthRequired } from '#/src/api/session/WithUserAuthRequired';
import { getSessionWorkspace } from '#/src/api/session/workspace';
import { SidebarMenu } from '#/src/app/(dashboard)/SidebarMenu';
import { ErrorPage } from '#/src/components/ErrorPage';
import PageLayout from '#/src/components/Page/PageLayout';
import { getQueryClient } from '#/src/utils/getQueryClient';

interface LayoutProps {
  children: React.ReactNode;
  settings?: React.ReactNode;
}

export const dynamic = 'force-dynamic';

const DashboardLayout = WithUserAuthRequired(async (props: LayoutProps) => {
  const queryClient = getQueryClient();

  const from = cookies().get('utm_from')?.value;
  const initialHiddenSidebar = cookies().get('hiddenSidebar')?.value;

  const { workspace, unauthorized } = await getSessionWorkspace(queryClient, {
    mandatory: true
  });

  if (workspace) {
    await Promise.all([
      getSessionUser(queryClient, { mandatory: true }),
      getSessionSubscription(queryClient, { mandatory: true }),
      getContentItems(queryClient, { prefetch: true, mandatory: true })
    ]);
  }

  if (unauthorized) {
    return (
      <ErrorPage
        title={'Session expired'}
        subtitle={`Please try to reauthenticate.`}
        fallbackURL={`/logout`}
        buttonText={`Sign In`}
        status={401}
      />
    );
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {workspace ? (
        <PageLayout desktopSidebar={<SidebarMenu />} initialHiddenSidebar={initialHiddenSidebar}>
          {props.children}
          {props.settings}
        </PageLayout>
      ) : (
        <SelectWorkspaceScreen from={from} />
      )}
    </HydrationBoundary>
  );
});

export default DashboardLayout;
