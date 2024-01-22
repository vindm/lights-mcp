'use client';
import { useCognitoSession } from '../../context/session/hooks/useCognitoSession';
import { useCognitoUser } from '../../context/session/hooks/useCognitoUser';
import { useWorkspace } from '../../context/session/hooks/useWorkspace';
import SelectWorkspaceScreen from '../../components/workspace/SelectWorkspaceScreen';
import Navigate from '#/src/components/Navigate';
import React from 'react';
import Page from '#/src/components/Page/Page';
import { DesktopSettingsSidebar } from '#/src/app/settings/sidebar';
import { useSearchParams } from 'next/navigation';

import WorkspaceGate from '#/src/components/workspaceGate';
import { runWithAmplifyServerContext } from '#/src/utils/amplifyServerUtils';
import { cookies } from 'next/headers';
import { getCurrentUser } from '@aws-amplify/auth/server';
import { redirect } from 'next/navigation';

interface LayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';
export default async function Layout(props: LayoutProps) {
  const searchParams = useSearchParams();
  const from = searchParams.get('from') || '/';
  try {
    await runWithAmplifyServerContext({
      nextServerContext: { cookies },
      operation: (contextSpec) => getCurrentUser(contextSpec)
    });
    // todo: Move gate inside this function
    return (
      <WorkspaceGate>
        <Page desktopSidebar={<DesktopSettingsSidebar />} from={from}>
          {props.children}
        </Page>
      </WorkspaceGate>
    );
  } catch (error) {
    console.log('ERROR!!!');
    console.error(error);
    redirect('/login');
  }
}
