'use client';
import { useCognitoSession } from '../../context/session/hooks/useCognitoSession';
import { useCognitoUser } from '../../context/session/hooks/useCognitoUser';
import Page from '../../components/Page/Page';
import { useWorkspace } from '../../context/session/hooks/useWorkspace';
import React, { useContext, useEffect, useState } from 'react';
import SelectWorkspaceScreen from '../../components/workspace/SelectWorkspaceScreen';
import ReconnectAdAccountsScreen from '../../components/adAccount/ReconnectAdAccountsScreen';
import Navigate from '../../components/Navigate';
import { useGetWorkspaces } from '#/src/api/workspace';
import { SessionContext } from '#/src/context/session/SessionContext';
import AuthenticationLayout from '#/src/components/auth/AuthenticationLayout';
import Spinner from '#/packages/ui/src/components/Spinner/Spinner';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout(props: LayoutProps) {
  const cognitoUser = useCognitoUser();
  const cognitoSession = useCognitoSession();
  const fbAccount = useGetFacebookAccount();
  const [reconnectFb, setReconnectFb] = useState<boolean | undefined>(undefined);
  const [workspace] = useWorkspace();

  const session = useContext(SessionContext);

  useEffect(() => {
    if (fbAccount?.expiredSession) {
      // TODO: check if you are admin of the account.

      setReconnectFb(true);
    } else {
      setReconnectFb(false);
    }
  }, [fbAccount]);

  if (cognitoUser === null) {
    return <Navigate to='/login' />;
  }

  if (cognitoSession === undefined || reconnectFb === undefined) {
    return <div />;
  }

  if (session?.loading) {
    return (
      <AuthenticationLayout>
        <div className='flex items-center justify-center h-48'>
          <Spinner size={'large'} />
        </div>
      </AuthenticationLayout>
    );
  }

  if (!workspace) {
    return <SelectWorkspaceScreen />;
  }

  if (reconnectFb) {
    return <ReconnectAdAccountsScreen />;
  }

  return <Page>{props.children}</Page>;
}

function useGetFacebookAccount() {
  const workspace = useWorkspace()[0];
  const facebookAdAccount = workspace?.adsAccount?.find((adAccount) => adAccount.type === 'META');
  return facebookAdAccount;
}
