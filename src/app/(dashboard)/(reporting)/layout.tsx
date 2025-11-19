import { cookies } from 'next/headers';
import React from 'react';
import { ChatWithDataProvider } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { SidebarMenu } from '#/src/app/(dashboard)/(reporting)/menu';
import PageLayout from '#/src/components/Page/PageLayout';
import { workspaceBelongsToUserCookieName } from '#/src/libs/session/consts';
import { UserPreferencesProvider } from '#/src/libs/session/user/UserPreferencesProvider';
import { getWorkspacePreferences } from '#/src/libs/session/workspace/workspacePreferences';

interface LayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';

const ReportingLayout = async (props: LayoutProps) => {
  const initialHiddenSidebar = (await cookies()).get('hiddenSidebar')?.value;
  const workspaceBelongsToUser =
    (await cookies()).get(workspaceBelongsToUserCookieName)?.value !== '0';

  const prefs = await getWorkspacePreferences();

  return (
    <ChatWithDataProvider>
      <UserPreferencesProvider {...prefs}>
        <PageLayout
          mainWrapClassName={'h-screen'}
          desktopSidebar={<SidebarMenu />}
          initialHiddenSidebar={initialHiddenSidebar}
          workspaceBelongsToUser={workspaceBelongsToUser}
        >
          {props.children}
        </PageLayout>
      </UserPreferencesProvider>
    </ChatWithDataProvider>
  );
};

export default ReportingLayout;
