'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { AvatarInitials, LoaderOverlay, Menu, classNames } from '#/packages/ui';
import { useAcceptInvite } from '#/src/api/invite';
import { useAnalytics } from '#/src/app/analytics';
import { AuthRedirecting } from '#/src/components/auth/AuthRedirecting';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { usePendingWorkspacesQuery, useWorkspacesQuery } from '#/src/queries/useWorkspacesQuery';
import { hashToId } from '#/src/utils/hashToId';
import CreateWorkspaceScreen from './CreateWorkspaceScreen';
import AuthenticationLayout from '../AuthenticationLayout';

export default function SelectWorkspaceScreen(props: { from?: string }) {
  const analytics = useAnalytics();
  const { data, isLoading } = useWorkspacesQuery({});
  const { data: pendingData, isLoading: isPendingLoading } = usePendingWorkspacesQuery({});
  const [workspace, setWorkspace] = useWorkspace();
  const acceptInvite = useAcceptInvite();

  const [redirecting, setRedirecting] = useState(Boolean(workspace));
  const [processing, setProcessing] = useState(!workspace && data?.length === 1);

  console.log('accepted', data);
  console.log('pending', pendingData);

  const Label = (props) => {
    const it = props.item;
    // const { data, isLoading, isSuccess } = useMembersQuery(it.id);

    return (
      <div className={'flex w-full items-center justify-between gap-2 truncate max-w-full'}>
        <span className={'truncate max-w-full'}>{it.name}</span>
        {/*<div>*/}
        {/*  {data*/}
        {/*    ?.slice(0, 3)*/}
        {/*    .map((user, i) => (*/}
        {/*      <AvatarInitials*/}
        {/*        id={parseInt(user.userId?.replace(/\D+/g, ''))}*/}
        {/*        size={'sm'}*/}
        {/*        name={[user.firstName, user.lastName].filter(Boolean).join(' ') || user.email}*/}
        {/*        className={classNames('border border-white', i > 0 ? '-ml-1' : '')}*/}
        {/*      />*/}
        {/*    ))}*/}
        {/*</div>*/}
      </div>
    );
  };

  const pendingIds = pendingData?.map((invite) => invite.workspace.id);

  const menuItems = useMemo(
    () =>
      [
        ...(pendingData?.map((invite) => ({
          id: invite.workspace.id,
          label: (
            <div className={'flex w-full items-center justify-between gap-4 truncate max-w-full'}>
              <span className={'truncate max-w-full'}>{invite.workspace.name}</span>
              <span className={'text-xs text-gray-600 font-normal group-hover:hidden'}>
                Invited by {invite.fromName}
              </span>
              <span className={'text-xs text-gray-600 font-medium hidden group-hover:inline'}>
                Accept invite
              </span>
            </div>
          ),
          icon: invite.workspace.logo ? (
            <img src={invite.workspace.logo} className='h-5 w-5 rounded-full' />
          ) : (
            <AvatarInitials id={hashToId(invite.workspace?.id)} name={invite.workspace?.name} />
          ),
          onClick: async () => {
            setRedirecting(true);
            try {
              await acceptInvite.mutateAsync(invite.id);
              analytics.track('members.invite.accept', {
                source: 'auth'
              });
              setTimeout(() => setWorkspace(invite.workspace), 300);
            } catch (e) {
              setRedirecting(false);
              console.log(e);
            }
          }
        })) || []),
        ...(data
          ?.filter((workspace) => !pendingIds?.includes(workspace.id))
          .map((it) => ({
            id: it.id,
            label: <Label item={it} />,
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
    [data, pendingData]
  );

  useEffect(() => {
    if (!workspace && pendingData?.length === 0 && data?.length === 1) {
      setWorkspace(data[0]);
    } else {
      setProcessing(false);
    }
  }, [data, pendingData]);

  useEffect(() => {
    if (workspace) {
      window.location.reload();
    }
  }, [workspace]);

  if (isLoading || isPendingLoading || processing) {
    return <AuthRedirecting from={props.from} />;
  }

  if (!data?.length && !pendingData?.length) {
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
