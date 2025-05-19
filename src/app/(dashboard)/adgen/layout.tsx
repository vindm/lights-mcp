import React from 'react';
import PageLayout from '#/src/components/Page/PageLayout';
import { AdgenSidebarMenu } from './menu';

interface LayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';

const AdgenLayout = async (props: LayoutProps) => {
  return (
    <PageLayout desktopSidebar={<AdgenSidebarMenu />} withFrom>
      {props.children}
    </PageLayout>
  );
};

export default AdgenLayout;
