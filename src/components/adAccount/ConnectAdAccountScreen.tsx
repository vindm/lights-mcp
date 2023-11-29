'use client';
import AuthenticationLayout from '../auth/AuthenticationLayout';
import { useWorkspace } from '../../context/session/hooks/useWorkspace';
import { useGetAdAccounts, useGetWorkspaces, useSyncAdAccounts } from '#/src/api/workspace';
import CreateWorkspaceScreen from './CreateWorkspaceScreen';
import React, { useCallback, useEffect, useMemo } from 'react';
import Loader from '#/src/components/Loader';
import AvatarInitials from '#/src/components/AvatarInitials';
import Button from '../Button';
import { ListBox, ListBoxItem, Separator } from 'react-aria-components';
import { DataSourceForm } from '#/src/components/workspace/DataSourceForm';

export default function ConnectAdAccountScreen(props) {
  const { workspace } = props;
  const syncAdAccount = useSyncAdAccounts();

  const formHandler = useCallback((form: any) => {
    console.log('FORm:', form);
    return syncAdAccount.mutateAsync(form);
  }, []);

  return (
    <AuthenticationLayout>
      <DataSourceForm formHandler={formHandler} adAccounts={workspace.adsAccount} />
    </AuthenticationLayout>
  );
}
