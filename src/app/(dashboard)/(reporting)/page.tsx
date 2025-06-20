import React from 'react';
import { HomepageHeader } from '#/src/components/Page/HomepageHeader';
import DashboardHome from './content';

export default function DashboardHomePage() {
  return (
    <div id={'home-page'}>
      <HomepageHeader />
      <DashboardHome />
    </div>
  );
}
