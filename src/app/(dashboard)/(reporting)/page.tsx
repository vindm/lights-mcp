import React from 'react';
import { HomepageHeader } from '#/src/components/Page/HomepageHeader';
import DashboardHome from './content';

export default function DashboardHomePage() {
  return (
    <>
      <HomepageHeader />
      <DashboardHome />
    </>
  );
}
