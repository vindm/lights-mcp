'use client';
import React, { useEffect, useState } from 'react';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import SelectWorkspaceScreen from '#/src/components/workspace/SelectWorkspaceScreen';
import ReconnectAdAccountsScreen from '#/src/components/adAccount/ReconnectAdAccountsScreen';
import Page from '#/src/components/Page/Page';

/*
TODO: Remove this, and move all into layout
 */
export default function Gate(props: { children: React.ReactNode }) {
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

  return <Page>{props.children}</Page>;
}

function useGetFacebookAccount() {
  const workspace = useWorkspace()[0];
  const facebookAdAccount = workspace?.adsAccount?.find((adAccount) => adAccount.type === 'META');
  return facebookAdAccount;
}
