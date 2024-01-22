'use client';
import React, { useEffect, useState } from 'react';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import SelectWorkspaceScreen from '#/src/components/workspace/SelectWorkspaceScreen';
import ReconnectAdAccountsScreen from '#/src/components/adAccount/ReconnectAdAccountsScreen';

/*
TODO: Remove this, and move all into layout. Move the calls over to SSR.
 */
export default function WorkspaceGate(props: { children: React.ReactNode }) {
  const fbAccount = useGetFacebookAccount();
  const [reconnectFb, setReconnectFb] = useState<boolean | undefined>(undefined);
  const [workspace] = useWorkspace();

  useEffect(() => {
    if (fbAccount?.expiredSession) {
      // TODO: check if you are admin of the account.

      setReconnectFb(true);
    } else {
      setReconnectFb(false);
    }
  }, [fbAccount]);

  if (reconnectFb === undefined) {
    return <div />;
  }

  if (!workspace) {
    return <SelectWorkspaceScreen />;
  }

  if (reconnectFb) {
    return <ReconnectAdAccountsScreen />;
  }

  return <>{props.children}</>;
}

function useGetFacebookAccount() {
  const workspace = useWorkspace()[0];
  const facebookAdAccount = workspace?.adsAccount?.find((adAccount) => adAccount.type === 'META');
  return facebookAdAccount;
}
