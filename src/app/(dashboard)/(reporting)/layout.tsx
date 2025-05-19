import { cookies } from 'next/headers';
import React from 'react';
import { ChatWithDataProvider } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { ContentItemActionsProvider } from '#/packages/content-item/components/ContentItemActionsProvider';
import { SidebarMenu } from '#/src/app/(dashboard)/(reporting)/SidebarMenu';
import PageLayout from '#/src/components/Page/PageLayout';

interface LayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';

const ReportingLayout = async (props: LayoutProps) => {
  const initialHiddenSidebar = cookies().get('hiddenSidebar')?.value;

  return (
    <ChatWithDataProvider>
      <ContentItemActionsProvider>
        <PageLayout desktopSidebar={<SidebarMenu />} initialHiddenSidebar={initialHiddenSidebar}>
          {props.children}
        </PageLayout>
      </ContentItemActionsProvider>
    </ChatWithDataProvider>
  );
};

export default ReportingLayout;
