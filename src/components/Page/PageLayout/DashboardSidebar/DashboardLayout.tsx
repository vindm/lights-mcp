import React from 'react';
import PageLayout from '#/src/components/Page/PageLayout';
import { SidebarMenu } from '#/src/components/Page/PageLayout/DashboardSidebar/menu';

export const DashboardPageLayout = (props) => {
  return <PageLayout desktopSidebar={<SidebarMenu />}>{props.children}</PageLayout>;
};
