import React, { Suspense } from 'react';
import Page from '#/src/components/Page/Page';
import { DesktopSettingsSidebar } from '#/src/app/settings/sidebar';
import { useSearchParams } from 'next/navigation';

import WorkspaceGate from '#/src/components/workspace/WorkspaceGate';
import { runWithAmplifyServerContext } from '#/src/utils/amplifyServerUtils';
import { cookies } from 'next/headers';
import { getCurrentUser } from '@aws-amplify/auth/server';
import { redirect } from 'next/navigation';
import FromWrapper from '#/src/app/settings/template';

interface LayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';
export default async function Layout(props: LayoutProps) {
  try {
    await runWithAmplifyServerContext({
      nextServerContext: { cookies },
      operation: (contextSpec) => getCurrentUser(contextSpec)
    });
    // todo: Move gate inside this function
    return <Suspense>{props.children}</Suspense>;
  } catch (error) {
    console.log('ERROR!!!');
    console.error(error);
    redirect('/login');
  }
}
