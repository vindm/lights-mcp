import { cookies } from 'next/headers';
import React from 'react';
import PageLayout from '#/src/components/Page/PageLayout';
import { workspaceBelongsToUserCookieName } from '#/src/libs/session/consts';
import { ResearchSidebarMenu } from './menu';

interface LayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';

const ResearchLayout = async (props: LayoutProps) => {
  const workspaceBelongsToUser =
    (await cookies()).get(workspaceBelongsToUserCookieName)?.value !== '0';

  return (
    <PageLayout
      mainClassName={'!p-0'}
      mainWrapClassName={'h-screen'}
      workspaceBelongsToUser={workspaceBelongsToUser}
      desktopSidebar={<ResearchSidebarMenu />}
    >
      {props.children}
    </PageLayout>
  );
};

export default ResearchLayout;
