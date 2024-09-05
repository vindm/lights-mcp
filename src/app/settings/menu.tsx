'use client';

import { SignalIcon } from '@heroicons/react/20/solid';
import { CubeIcon, UserCircleIcon, UserGroupIcon, UsersIcon } from '@heroicons/react/24/outline';
import React from 'react';
import MenuItem, { MenuItemCounterBadge } from '#/src/components/Page/MenuItem';
import WorkspaceDropdown from '#/src/components/workspace/WorkspaceDropdown';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useMembersQuery } from '#/src/queries/useMembersQuery';
import { usePendingWorkspacesQuery } from '#/src/queries/useWorkspacesQuery';

export const SettingsSidebarMenu = () => {
  const [workspace] = useWorkspace();
  const pendingWorkspacesQuery = usePendingWorkspacesQuery();
  const membersQuery = useMembersQuery();
  const connectedAccounts = workspace?.adsAccount;

  const pendingMembers = membersQuery.data?.filter((member) => member.inviteId && !member.accepted);
  const pendingWorkspaces = pendingWorkspacesQuery.data;
  const expiredDataSources = connectedAccounts?.filter((acc) => acc.expiredSession);

  return (
    <>
      <div className={'mx-6 mb-4'}>
        <WorkspaceDropdown disableOptions={true} />
      </div>
      <nav className='flex flex-1 flex-col overflow-hidden'>
        <ul className='space-y-1 flex grow flex-col gap-2 mx-6'>
          <h6 className='text-xs font-semibold leading-6 text-gray-500'>Workspace</h6>
          <ul role='list' className='space-y-1 flex flex-col gap-2'>
            <MenuItem
              icon={UsersIcon}
              name='Members'
              href='/settings/members'
              notification={Boolean(pendingMembers?.length)}
              badge={<MenuItemCounterBadge count={pendingMembers?.length} />}
            />
            <MenuItem
              icon={SignalIcon}
              name='Data sources'
              href='/settings/datasources'
              notification={Boolean(expiredDataSources?.length)}
              badge={<MenuItemCounterBadge count={expiredDataSources?.length} />}
            />
            <MenuItem
              icon={CubeIcon}
              name='Custom dimensions'
              href='/settings/custom-dimensions'
              // badge={
              //   <MenuItemCounterBadge>{customDimensionsQuery.data?.length}</MenuItemCounterBadge>
              // }
            />
          </ul>

          <h6 className='text-xs font-semibold leading-6 text-gray-500 mt-2'>Account</h6>
          <ul role='list' className='space-y-1 flex flex-col gap-2'>
            <MenuItem icon={UserCircleIcon} name='Profile' href='/settings/profile' />
            <MenuItem
              icon={UserGroupIcon}
              name='Workspaces'
              href='/settings/workspaces'
              notification={Boolean(pendingWorkspaces?.length)}
              badge={<MenuItemCounterBadge count={pendingWorkspaces?.length} />}
            />
          </ul>
        </ul>
      </nav>
    </>
  );
};
