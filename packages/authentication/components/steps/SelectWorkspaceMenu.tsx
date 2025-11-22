'use client';

import React, { FC, memo, useMemo, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { UseReadOrganizationsResponse } from '#/packages/api/organization';
import {
  AvatarInitials,
  DropdownMenuSearchField,
  IMenuItem,
  LoaderOverlay,
  Menu,
  MenuItemsGroup,
  MenuProps,
  MenuSearchEmptyResult,
  classNames,
  hashToId
} from '#/packages/ui';
import { useMenuSearch } from '#/packages/ui/src/components/Menu/MenuSearch/useMenuSearch';
import { WorkspaceMembersStack } from '#/packages/workspace/components/WorkspaceMembersStack';
import { WorkspaceInvites } from '#/packages/workspace/queries/usePendingWorkspacesQuery/usePendingWorkspacesQuery.type';
import { WorkspaceWithMembers } from '#/packages/workspace/types/Workspace';
import { WorkspaceInvite } from '#/packages/workspace/types/WorkspaceInvite';
import { useAcceptInviteMutation } from '#/packages/workspace-member/queries/useAcceptInviteMutation';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { OnboardingStepLayout } from '../OnboardingSteps/OnboardingStepLayout';

export const SelectWorkspaceMenu: FC<{
  organizationsList?: UseReadOrganizationsResponse;
  pendingWorkspacesList?: WorkspaceInvites;
  workspacesList?: WorkspaceWithMembers[];
  isLoading?: boolean;
}> = ({ organizationsList, pendingWorkspacesList, workspacesList, isLoading }) => {
  const [workspace, setWorkspace] = useWorkspace();
  const analytics = useAnalytics();
  const acceptInvite = useAcceptInviteMutation();

  const [redirecting, setRedirecting] = useState(Boolean(workspace));
  const pendingIds = pendingWorkspacesList?.map((invite) => invite.workspace.id);

  const options = useMemo(
    () =>
      [
        ...(pendingWorkspacesList?.map((invite) => ({
          id: invite.workspace.id,
          buttonProps: { className: 'px-2 py-2.5' },
          searchKey: invite.workspace.name,
          label: <WorkspaceMenuItem invite={invite} />,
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
        ...(workspacesList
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
    [pendingWorkspacesList, workspacesList, acceptInvite, analytics, setWorkspace, pendingIds]
  );

  const {
    menuItems,
    filter,
    filteredKeys: hiddenKeys,
    onFilterChange,
    sort,
    handleScroll
  } = useMenuSearch<IMenuItem>(options);

  const workspacesByOrganization = useMemo(() => {
    const allWorkspaces = workspacesList || [];
    const hasAnyOrganization = allWorkspaces.some((ws) => ws.organizationId);

    if (!hasAnyOrganization) {
      return null;
    }

    const grouped = new Map<string | null, typeof menuItems>();

    menuItems.forEach((item) => {
      const workspace = allWorkspaces.find((ws) => ws.id === item.id);
      const orgId = workspace?.organizationId ?? null;

      if (!grouped.has(orgId)) {
        grouped.set(orgId, []);
      }

      const group = grouped.get(orgId);

      if (group) {
        group.push(item);
      }
    });

    const groups: MenuItemsGroup[] = [];

    organizationsList?.forEach((org) => {
      const items = grouped.get(org.id);
      if (items && items.length > 0) {
        groups.push({
          header: org.name,
          items
        });
      }
    });

    const noOrgItems = grouped.get(null);
    if (noOrgItems && noOrgItems.length > 0) {
      groups.push({
        header: 'No organization',
        items: noOrgItems
      });
    }

    return groups;
  }, [workspacesList, menuItems, organizationsList]);

  return (
    <OnboardingStepLayout title='Select your workspace'>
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
          groups={workspacesByOrganization || undefined}
          items={workspacesByOrganization ? undefined : menuItems}
          hiddenKeys={hiddenKeys}
          sortFn={sort}
          onScroll={handleScroll}
        />
      </div>
    </OnboardingStepLayout>
  );
};

export const SearchResultsMenu = memo<MenuProps>((props) => {
  return (
    <Menu
      size={'lg'}
      {...props}
      className={classNames(
        'w-full flex flex-col sm:max-h-[300px] overflow-y-auto rounded-lg',
        props.className
      )}
      sectionClassName={classNames(
        'divide-y divide-black/5 first:border-none first:divide-none [&>*:nth-child(2)]:border-none [&>*:nth-child(2)]:divide-none !p-0 !m-0',
        props.sectionClassName
      )}
    />
  );
});

const WorkspaceMenuItem: FC<{ invite: WorkspaceInvite }> = ({ invite }) => {
  return (
    <div className={'flex w-full items-center justify-between gap-2 truncate max-w-full h-[40px]'}>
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
        <WorkspaceMembersStack hideName limit={3} workspace={invite.workspace} size={'md'} />
      </div>
    </div>
  );
};
