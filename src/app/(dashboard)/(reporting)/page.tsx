import React from 'react';
import { PageHeader } from '#/src/components/Page/PageHeader';
import DashboardHome from './content';

export default function DashboardHomePage() {
  return (
    <div id={'home-page'}>
      <PageHeader
        title={'Home'}
        subtitle={
          'Welcome to Superads, simple and powerful ad analytics that helps everyone make better decisions.'
        }
      />

      <DashboardHome />
    </div>
  );
}
