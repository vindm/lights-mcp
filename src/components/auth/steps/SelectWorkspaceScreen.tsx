'use client';
import { BellAlertIcon } from '@heroicons/react/24/outline';
import React, { useEffect, useMemo, useState } from 'react';
import { AvatarInitials, LoaderOverlay, Menu, classNames } from '#/packages/ui';
import { useAcceptInvite } from '#/src/api/invite';
import { useAnalytics } from '#/src/app/analytics';
import { AuthRedirecting } from '#/src/components/auth/AuthRedirecting';
import { WorkspaceMembersStack } from '#/src/components/workspace/WorkspaceMembersStack';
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

  const Label = (props) => {
    const it = props.item;
    // const { data, isLoading, isSuccess } = useMembersQuery(it.id);

    return (
      <div className={'flex w-full items-center justify-between gap-2 truncate max-w-full h-10'}>
        <span className={'truncate max-w-full font-medium'}>{it.name}</span>
        <div className={'p-1'}>
          <WorkspaceMembersStack hideName limit={3} workspace={it} size={'md'} />
        </div>
      </div>
    );
  };

  const pendingIds = pendingData?.map((invite) => invite.workspace.id);

  const menuItems = useMemo(
    () =>
      [
        ...(pendingData?.map((invite) => ({
          id: invite.workspace.id,
          buttonProps: { className: 'px-2 py-2.5' },
          label: (
            <div
              className={
                'flex w-full items-center justify-between gap-4 truncate max-w-full h-[40px]'
              }
            >
              <div className={'flex flex-col items-start gap-px'}>
                <span className={'truncate max-w-full font-medium'}>{invite.workspace.name}</span>
                <div className={'flex flex-col min-w-24 justify-start gap-2'}>
                  <div
                    className={
                      'flex shrink-0 italic text-xs text-callout-8 font-semibold items-center justify-start gap-1.5'
                    }
                  >
                    <span className={'truncate font-semibold text-xs text-callout-8 italic'}>
                      Invite from <span className={'font-bold'}>{invite?.fromName}</span>
                    </span>
                    {/*<BellAlertIcon className={'w-3 h-3 text-accent-8 shrink-0'} />*/}
                    {/*<span className={'hidden group-hover:inline truncate'}>*/}
                    {/*  Accept invite from{' '}*/}
                    {/*  <span className={'truncate font-semibold'}>{invite.fromName}</span>*/}
                    {/*</span>*/}
                  </div>
                </div>
              </div>

              <WorkspaceMembersStack size={'md'} workspace={invite.workspace} />
            </div>
          ),
          icon: invite.workspace.logo ? (
            <img
              src={invite.workspace.logo}
              className='h-8 w-8 rounded-full outline outline-white'
            />
          ) : (
            <AvatarInitials
              size={'xl'}
              className={'outline outline-white'}
              id={hashToId(invite.workspace?.id)}
              name={invite.workspace?.name}
            />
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
            buttonProps: { className: 'px-2 py-2.5' },
            icon: it.logo ? (
              <img src={it.logo} className='h-8 w-8 rounded-full outline outline-white' />
            ) : (
              <AvatarInitials
                size={'xl'}
                id={hashToId(it?.id)}
                name={it?.name}
                className={'outline outline-white'}
              />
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
            'rounded-lg'
          )}
          sectionClassName={'divide-y divide-black/5 border-y border-y-black/5 !p-0 !m-0'}
          items={menuItems}
        />
      </div>
    </AuthenticationLayout>
  );
}
