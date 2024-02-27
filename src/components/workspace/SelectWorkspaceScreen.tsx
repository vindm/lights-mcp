'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { ListBox, ListBoxItem } from 'react-aria-components';
import { useRouter } from 'next/navigation';
import { AvatarInitials, Button, classNames, LoaderOverlay, Menu } from '#/packages/ui';
import AuthenticationLayout, { AuthRedirecting } from '../auth/AuthenticationLayout';
import { useWorkspace } from '../../context/session/hooks/useWorkspace';
import CreateWorkspaceScreen from './CreateWorkspaceScreen';
import { useWorkspacesQuery } from '#/src/queries/useWorkspacesQuery';
import { hashToId } from '#/src/utils/hashToId';

export default function SelectWorkspaceScreen() {
  const navigate = useRouter();
  const { data, isLoading } = useWorkspacesQuery({});
  const [workspace, setWorkspace] = useWorkspace();

  const [redirecting, setRedirecting] = useState(Boolean(workspace));
  const [processing, setProcessing] = useState(!workspace && data?.length === 1);

  const menuItems = useMemo(
    () =>
      [
        ...(data?.map((it) => ({
          id: it.id,
          label: it.name,
          icon: it.logo ? (
            <img src={it.logo} className='h-5 w-5 rounded-full' />
          ) : (
            <AvatarInitials id={hashToId(it?.id)} name={it?.name} />
          )
        })) || [])
      ].filter(Boolean),
    [data]
  );

  function onSelectChange(selection: Set<string>) {
    if (selection.size > 0) {
      const item = data!.find((it) => selection.values().next().value == it.id);
      if (item) {
        setRedirecting(true);
        setWorkspace(item);
      }
    }
  }

  useEffect(() => {
    if (!workspace && data?.length === 1) {
      setWorkspace(data[0]);
    } else {
      setProcessing(false);
    }
  }, [data]);

  useEffect(() => {
    if (workspace) {
      navigate.refresh();
    }
  }, [workspace]);

  if (isLoading || processing) {
    return <AuthRedirecting />;
  }

  if (!data?.length) {
    return <CreateWorkspaceScreen />;
  }

  return (
    <AuthenticationLayout header='Select your workspace' id={'workspace-selector'}>
      <div className={'relative'}>
        <LoaderOverlay isLoading={redirecting} />
        <Menu
          className={classNames(
            'w-full flex flex-col max-h-[300px] overflow-y-auto',
            'rounded-lg bg-neutral-3'
          )}
          sectionClassName={'gap-y-1'}
          items={menuItems}
          selectionMode='single'
          onSelectionChange={onSelectChange}
        />
      </div>
    </AuthenticationLayout>
  );
}
