'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AvatarInitials, classNames, LoaderOverlay, Menu } from '#/packages/ui';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useWorkspacesQuery } from '#/src/queries/useWorkspacesQuery';
import { hashToId } from '#/src/utils/hashToId';
import AuthenticationLayout, { AuthRedirecting } from '../auth/AuthenticationLayout';
import CreateWorkspaceScreen from './CreateWorkspaceScreen';

export default function SelectWorkspaceScreen(props: { from?: string }) {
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
          ),
          onClick: () => {
            setRedirecting(true);
            setWorkspace(it);
          }
        })) || [])
      ].filter(Boolean),
    [data]
  );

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
    return <AuthRedirecting from={props.from} />;
  }

  if (!data?.length) {
    return <CreateWorkspaceScreen from={props.from} />;
  }

  return (
    <AuthenticationLayout
      header='Select your workspace'
      id={'workspace-selector'}
      from={props.from}
    >
      <div className={'relative'}>
        <LoaderOverlay isLoading={redirecting} />
        <Menu
          className={classNames(
            'w-full flex flex-col max-h-[300px] overflow-y-auto',
            'rounded-lg bg-neutral-3'
          )}
          sectionClassName={'gap-y-1'}
          items={menuItems}
        />
      </div>
    </AuthenticationLayout>
  );
}
