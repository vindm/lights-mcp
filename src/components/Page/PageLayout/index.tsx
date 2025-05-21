import { cookies } from 'next/headers';
import React from 'react';
import PageLayout from './PageLayout';

export default async function PageLayoutAsync(props: any) {
  const sidebarWidth = (await cookies()).get('nav-sidebar-width')?.value;

  return <PageLayout sidebarWidth={sidebarWidth} {...props} />;
}
