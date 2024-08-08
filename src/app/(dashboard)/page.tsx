import React from 'react';
import DashboardHome from '#/src/app/(dashboard)/content';
import { PageHeader } from '#/src/components/Page/PageHeader';

export default async function DashboardHomePage() {
  return (
    <div id={'home-page'}>
      <PageHeader
        title={'Home'}
        subtitle={
          'Welcome to SuperAds, simple and powerful ad analytics that helps everyone make better decisions.'
        }
      />
      <DashboardHome />
    </div>
  );
}
