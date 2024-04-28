'use client';

import { SignalIcon } from '@heroicons/react/20/solid';
import {
  BellIcon,
  CubeIcon,
  UserCircleIcon,
  UserGroupIcon,
  UsersIcon
} from '@heroicons/react/24/outline';
import React from 'react';
import { classNames } from '#/packages/ui';
import MenuItem from '#/src/components/Page/MenuItem';
import WorkspaceDropdown from '#/src/components/workspace/WorkspaceDropdown';
import { useUserWorkspaces } from '#/src/hooks/useUserWorkspaces';
import { useAdAccountsQuery } from '#/src/queries/useAdAccountsQuery';
import { useCustomBreakdownQuery } from '#/src/queries/useCustomDimensionsQuery';
import { useMembersQuery } from '#/src/queries/useMembersQuery';
import { usePendingWorkspacesQuery } from '#/src/queries/useWorkspacesQuery';

export const SettingsSidebarMenu = () => {
  const pendingWorkspacesQuery = usePendingWorkspacesQuery();
  const membersQuery = useMembersQuery();

  const pendingMembers = membersQuery.data?.filter((member) => member.inviteId && !member.accepted);
  const { data: connectedAccounts } = useAdAccountsQuery();
  const customDimensionsQuery = useCustomBreakdownQuery();
  const userWorkspaces = useUserWorkspaces();

  return (
    <nav className='flex flex-1 flex-col overflow-hidden'>
      <ul className='space-y-1 flex grow flex-col gap-2 mx-6'>
        <h6 className='text-xs font-semibold leading-6 text-gray-400'>Workspace</h6>
        <ul role='list' className='space-y-1 flex flex-col gap-2'>
          <MenuItem
            icon={UsersIcon}
            name='Members'
            href='/settings/members'
            notification={Boolean(pendingMembers?.length)}
            badge={
              <div
                className={classNames(
                  'flex items-center justify-center w-2.5 h-2.5',
                  'rounded-full'
                )}
              >
                {membersQuery.data?.length}
              </div>
            }
          />
          <MenuItem
            icon={SignalIcon}
            name='Data sources'
            href='/settings/datasources'
            notification={Boolean(connectedAccounts?.filter((acc) => acc.expiredSession).length)}
            badge={
              connectedAccounts?.length ? (
                <div
                  className={classNames(
                    'flex items-center justify-center w-2.5 h-2.5',
                    'rounded-full'
                  )}
                >
                  {connectedAccounts?.length}
                </div>
              ) : null
            }
          />
          <MenuItem
            icon={CubeIcon}
            name='Custom dimensions'
            href='/settings/custom-dimensions'
            badge={
              customDimensionsQuery?.isLoading ? null : (
                <div
                  className={classNames(
                    'flex items-center justify-center w-2.5 h-2.5',
                    'rounded-full'
                  )}
                >
                  {customDimensionsQuery.data?.length}
                </div>
              )
            }
          />
        </ul>

        <h6 className='text-xs font-semibold leading-6 text-gray-400 mt-2'>Account</h6>
        <ul role='list' className='space-y-1 flex flex-col gap-2'>
          <MenuItem icon={UserCircleIcon} name='Profile' href='/settings/profile' />
          <MenuItem
            icon={UserGroupIcon}
            name='Workspaces'
            href='/settings/workspaces'
            notification={Boolean(pendingWorkspacesQuery.data?.length)}
            badge={
              <div
                className={classNames(
                  'flex items-center justify-center w-2.5 h-2.5',
                  'rounded-full'
                )}
              >
                {userWorkspaces.workspaces.length}
              </div>
            }
          />
        </ul>
      </ul>
      <div className={'m-6'}>
        <WorkspaceDropdown disableOptions={true} />
      </div>
    </nav>
  );
};
