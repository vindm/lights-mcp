'use client';
import { useRouter } from 'next/navigation';
import React, { useEffect, useMemo, useState } from 'react';
import { AvatarInitials, LoaderOverlay, Menu, classNames } from '#/packages/ui';
import { AuthRedirecting } from '#/src/components/auth/AuthRedirecting';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { usePendingWorkspacesQuery, useWorkspacesQuery } from '#/src/queries/useWorkspacesQuery';
import { hashToId } from '#/src/utils/hashToId';
import CreateWorkspaceScreen from './CreateWorkspaceScreen';
import AuthenticationLayout from '../AuthenticationLayout';

export default function SelectWorkspaceScreen(props: { from?: string }) {
  const navigate = useRouter();
  const { data, isLoading } = useWorkspacesQuery({});
  const { data: pendingData, isLoading: isPendingLoading } = usePendingWorkspacesQuery({});
  const [workspace, setWorkspace] = useWorkspace();

  console.log(pendingData);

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
      isModal
    >
      <div className={'relative flex flex-col flex-1 max-h-full overflow-hidden'}>
        <LoaderOverlay isLoading={redirecting} />
        <Menu
          size={'lg'}
          className={classNames(
            'w-full flex flex-col sm:max-h-[300px] overflow-y-auto',
            'rounded-lg bg-black/5'
          )}
          sectionClassName={'divide-y divide-black/5 !p-0 !m-0'}
          items={menuItems}
        />
      </div>
    </AuthenticationLayout>
  );
}
