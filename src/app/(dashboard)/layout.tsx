import React from 'react';
import WorkspaceGate from '#/src/components/workspaceGate';
import { runWithAmplifyServerContext } from '#/src/utils/amplifyServerUtils';
import { cookies } from 'next/headers';
import { getCurrentUser } from '@aws-amplify/auth/server';
import { redirect } from 'next/navigation';
import Page from '#/src/components/Page/Page';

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
    return (
      <WorkspaceGate>
        <Page>{props.children}</Page>
      </WorkspaceGate>
    );
  } catch (error) {
    console.log('ERROR!!!');
    console.error(error);
    redirect('/login');
  }
}
