'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { AuthRedirecting } from '#/packages/authentication/components/AuthRedirecting';
import {
  AvatarInitials,
  DropdownMenuSearchField,
  IMenuItem,
  LoaderOverlay,
  Menu,
  MenuSearchEmptyResult,
  classNames,
  hashToId
} from '#/packages/ui';
import { useMenuSearch } from '#/packages/ui/src/components/Menu/MenuSearch/useMenuSearch';
import { WorkspaceMembersStack } from '#/packages/workspace/components/WorkspaceMembersStack';
import {
  usePendingWorkspacesQuery,
  useWorkspacesQuery
} from '#/packages/workspace/queries/useWorkspacesQuery';
import { useAcceptInviteMutation } from '#/packages/workspace-member/queries/useAcceptInviteMutation';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import CreateWorkspaceScreen from './CreateWorkspaceScreen';
import AuthenticationLayout from '../AuthenticationLayout';

export default function SelectWorkspaceScreen(props: { from?: string }) {
  const analytics = useAnalytics();
  const acceptInvite = useAcceptInviteMutation();
  const [workspace, setWorkspace] = useWorkspace();

  const { data, isLoading, isError } = useWorkspacesQuery({});

  const {
    data: pendingData,
    isLoading: isPendingLoading,
    isError: isPendingError
  } = usePendingWorkspacesQuery();

  const [redirecting, setRedirecting] = useState(Boolean(workspace));
  const [processing, setProcessing] = useState(!workspace && data?.length === 1);

  const pendingIds = pendingData?.map((invite) => invite.workspace.id);

  const menuItems = useMemo(
    () =>
      [
        ...(pendingData?.map((invite) => ({
          id: invite.workspace.id,
          buttonProps: { className: 'px-2 py-2.5' },
          searchKey: invite.workspace.name,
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
                      'flex shrink-0 italic text-xs text-callout-800 font-medium items-center justify-start gap-1.5'
                    }
                  >
                    <span className={'truncate font-medium text-xs text-callout-800 italic'}>
                      Invite from <span className={'font-medium'}>{invite?.fromName}</span>
                    </span>
                  </div>
                </div>
              </div>

              <WorkspaceMembersStack hideName limit={3} workspace={invite.workspace} size={'md'} />
            </div>
          ),
          icon: (
            <AvatarInitials
              size={'lg'}
              className={'outline outline-white'}
              id={hashToId(invite.workspace?.id)}
              name={invite.workspace?.name}
              picture={invite.workspace.logo}
            />
          ),
          onClick: async () => {
            setRedirecting(true);
            try {
              await acceptInvite.mutateAsync(invite.id);
              analytics.track('members.invite.accept', {
                source: 'auth'
              });
            } catch (e) {
              setRedirecting(false);
              console.error(e);
            }
          }
        })) || []),
        ...(data
          ?.filter((workspace) => !pendingIds || !pendingIds?.includes(workspace.id))
          .map((it) => ({
            id: it.id,
            searchKey: it.name,
            label: (
              <div
                className={
                  'flex w-full items-center justify-between gap-2 truncate max-w-full h-10'
                }
              >
                <span className={'truncate max-w-full font-medium'}>{it.name}</span>
                <div className={'p-1'}>
                  <WorkspaceMembersStack hideName limit={3} workspace={it} size={'md'} />
                </div>
              </div>
            ),
            buttonProps: { className: 'px-2 py-2.5' },
            icon: (
              <AvatarInitials
                size={'lg'}
                id={hashToId(it?.id)}
                name={it?.name}
                picture={it.logo}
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

  const {
    filter,
    filteredKeys: hiddenKeys,
    onFilterChange,
    sort
  } = useMenuSearch<IMenuItem>(menuItems);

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

  if (!isError && !data?.length && !isPendingError && !pendingData?.length) {
    return <CreateWorkspaceScreen from={props.from} />;
  }

  return (
    <AuthenticationLayout
      header='Select your workspace'
      id={'workspace-selector'}
      from={props.from}
      isModal
    >
      <div className={'relative flex flex-col flex-1 max-h-full gap-y-2 overflow-hidden'}>
        <LoaderOverlay isLoading={redirecting} />
        {isError ? null : (
          <DropdownMenuSearchField
            autoFocus={true}
            value={filter}
            placeholder={'Search workspace...'}
            aria-label={'Search workspace'}
            onChange={(e) => onFilterChange(e?.target?.value)}
          />
        )}
        <Menu
          emptyList={
            filter ? (
              <MenuSearchEmptyResult label={'No workspaces found'} />
            ) : isError ? (
              'Something went wrong. Please try to refresh the page.'
            ) : (
              'No workspaces found'
            )
          }
          size={'lg'}
          className={classNames(
            'w-full flex flex-col sm:max-h-[300px] overflow-y-auto',
            'rounded-lg'
          )}
          sectionClassName={
            'divide-y divide-black/5 first:border-none border-y border-y-black/5 !p-0 !m-0'
          }
          items={menuItems}
          hiddenKeys={hiddenKeys}
          sortFn={sort}
        />
      </div>
    </AuthenticationLayout>
  );
}
