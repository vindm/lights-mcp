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

export default function Layout(props) {
  const cognitoUser = useCognitoUser();
  const cognitoSession = useCognitoSession();
  const [workspace] = useWorkspace();

  const searchParams = useSearchParams();
  const from = searchParams.get('from') || '/';

  if (!cognitoUser) {
    return <Navigate to='/login' />;
  }
  if (!cognitoSession) {
    return <div>Loading...</div>;
  }

  if (!workspace) {
    return <SelectWorkspaceScreen />;
  }

  return (
    <Page desktopSidebar={<DesktopSettingsSidebar />} from={from}>
      {props.children}
    </Page>
  );
}
