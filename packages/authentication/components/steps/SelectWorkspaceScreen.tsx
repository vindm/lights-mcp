'use client';
import { keepPreviousData } from '@tanstack/react-query';
import { useFlag } from '@unleash/nextjs';
import React, { memo, useEffect, useMemo, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { AuthRedirecting } from '#/packages/authentication/components/AuthRedirecting';
import {
  AvatarInitials,
  DropdownMenuSearchField,
  IMenuItem,
  LoaderOverlay,
  Menu,
  MenuProps,
  MenuSearchEmptyResult,
  classNames,
  hashToId
} from '#/packages/ui';
import { useMenuSearch } from '#/packages/ui/src/components/Menu/MenuSearch/useMenuSearch';
import { WorkspaceMembersStack } from '#/packages/workspace/components/WorkspaceMembersStack';
import { usePendingWorkspacesQuery } from '#/packages/workspace/queries/usePendingWorkspacesQuery';
import { useWorkspacesQuery } from '#/packages/workspace/queries/useWorkspacesQuery';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { useAcceptInviteMutation } from '#/packages/workspace-member/queries/useAcceptInviteMutation';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import CreateWorkspaceScreen from './CreateWorkspaceScreen';
import AuthenticationLayout from '../AuthenticationLayout';
import { OnboardingScreen } from '../OnboardingSteps/OnboardingScreen';

export default function SelectWorkspaceScreen(props: { from?: string; workspaces: Workspace[] }) {
  const analytics = useAnalytics();
  const [workspace, setWorkspace] = useWorkspace();
  const isOrganizationCreationEnabled = useFlag('superads.sign-up.organization');

  const workspacesQuery = useWorkspacesQuery();

  const pendingWorkspacesQuery = usePendingWorkspacesQuery({
    placeholderData: keepPreviousData
  });

  const isLoading = workspacesQuery.isLoading || pendingWorkspacesQuery.isLoading;

  const acceptInvite = useAcceptInviteMutation();

  const [redirecting, setRedirecting] = useState(Boolean(workspace));
  const [processing, setProcessing] = useState(
    !workspace && workspacesQuery.data?.length === 1 && pendingWorkspacesQuery.data?.length === 0
  );

  const pendingIds = pendingWorkspacesQuery.data?.map((invite) => invite.workspace.id);

  const options = useMemo(
    () =>
      [
        ...(pendingWorkspacesQuery.data?.map((invite) => ({
          id: invite.workspace.id,
          buttonProps: { className: 'px-2 py-2.5' },
          searchKey: invite.workspace.name,
          label: (
            <div
              className={
                'flex w-full items-center justify-between gap-2 truncate max-w-full h-[40px]'
              }
            >
              <div className={'flex flex-col items-start gap-px truncate'}>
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

              <div className={'p-1'}>
                <WorkspaceMembersStack
                  hideName
                  limit={3}
                  workspace={invite.workspace}
                  size={'md'}
                />
              </div>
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
              const r = await acceptInvite.mutateAsync(invite.id);
              analytics.track('members.invite.accept', {
                source: 'auth'
              });

              setWorkspace(r.workspace, { redirectTo: '/' });
            } catch (e) {
              setRedirecting(false);
              console.error(e);
            }
          }
        })) || []),
        ...(workspacesQuery.data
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
              setWorkspace(it, { redirectTo: '/' });
            }
          })) || [])
      ].filter(Boolean),
    [
      pendingWorkspacesQuery.data,
      workspacesQuery.data,
      acceptInvite,
      analytics,
      setWorkspace,
      pendingIds
    ]
  );

  const {
    menuItems,
    filter,
    filteredKeys: hiddenKeys,
    onFilterChange,
    sort,
    handleScroll
  } = useMenuSearch<IMenuItem>(options);

  useEffect(() => {
    if (
      !workspace &&
      workspacesQuery.data?.length === 1 &&
      pendingWorkspacesQuery.data?.length === 0
    ) {
      setWorkspace(workspacesQuery.data[0], { redirectTo: '/' });
    } else {
      setProcessing(false);
    }
  }, [workspacesQuery.data, pendingWorkspacesQuery.data]);

  if (isLoading || processing) {
    return <AuthRedirecting from={props.from} />;
  }

  if (
    !workspace &&
    workspacesQuery.isSuccess &&
    !workspacesQuery.data?.length &&
    pendingWorkspacesQuery.isSuccess &&
    !pendingWorkspacesQuery.data?.length
  ) {
    return isOrganizationCreationEnabled ? (
      <OnboardingScreen />
    ) : (
      <CreateWorkspaceScreen from={props.from} />
    );
  }

  return (
    <AuthenticationLayout
      header='Select your workspace'
      id={'workspace-selector'}
      from={props.from}
      isModal
    >
      <div className={'relative flex flex-col flex-1 max-h-full gap-y-2 overflow-hidden'}>
        <LoaderOverlay isLoading={redirecting || isLoading} />
        <DropdownMenuSearchField
          autoFocus={true}
          value={filter}
          placeholder={'Search workspace...'}
          aria-label={'Search workspace'}
          onChange={onFilterChange}
        />
        <SearchResultsMenu
          emptyList={
            filter ? (
              <MenuSearchEmptyResult label={'No workspaces found'} />
            ) : isLoading ? (
              ''
            ) : (
              'No workspaces found'
            )
          }
          items={menuItems}
          hiddenKeys={hiddenKeys}
          sortFn={sort}
          onScroll={handleScroll}
        />
      </div>
    </AuthenticationLayout>
  );
}

export const SearchResultsMenu = memo<MenuProps>((props) => {
  return (
    <Menu
      size={'lg'}
      emptyList={props.hiddenKeys?.length ? 'No items matched' : 'No items found'}
      {...props}
      className={classNames(
        'w-full flex flex-col sm:max-h-[300px] overflow-y-auto rounded-lg',
        props.className
      )}
      sectionClassName={classNames(
        'divide-y divide-black/5 first:border-none border-y border-y-black/5 !p-0 !m-0',
        props.sectionClassName
      )}
    />
  );
});
