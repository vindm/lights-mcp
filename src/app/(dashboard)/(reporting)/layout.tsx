import { cookies } from 'next/headers';
import React from 'react';
import { ChatWithDataProvider } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { SidebarMenu } from '#/src/app/(dashboard)/(reporting)/SidebarMenu';
import PageLayout from '#/src/components/Page/PageLayout';
import {
  insightsConfigCookieName,
  workspaceBelongsToUserCookieName
} from '#/src/libs/session/consts';

interface LayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';

const ReportingLayout = async (props: LayoutProps) => {
  const initialHiddenSidebar = (await cookies()).get('hiddenSidebar')?.value;
  const workspaceBelongsToUser =
    (await cookies()).get(workspaceBelongsToUserCookieName)?.value !== '0';

  const insightsConfig = (await cookies()).get(insightsConfigCookieName)?.value;
  const initialInsightsConfig = insightsConfig ? JSON.parse(insightsConfig) : null;

  return (
    <ChatWithDataProvider>
      <PageLayout
        desktopSidebar={<SidebarMenu />}
        initialHiddenSidebar={initialHiddenSidebar}
        workspaceBelongsToUser={workspaceBelongsToUser}
        initialInsightsConfig={initialInsightsConfig}
      >
        {props.children}
      </PageLayout>
    </ChatWithDataProvider>
  );
};

export default ReportingLayout;
