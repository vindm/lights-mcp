'use client';

import { SignalIcon } from '@heroicons/react/20/solid';
import { CubeIcon, UserCircleIcon, UserGroupIcon, UsersIcon } from '@heroicons/react/24/outline';
import { useSearchParams } from 'next/navigation';
import React from 'react';
import { SubscriptionMenuItems } from '#/packages/subscription/components/SubscriptionMenuItems';
import { usePendingWorkspacesQuery } from '#/packages/workspace/queries/useWorkspacesQuery';
import { useMembersQuery } from '#/packages/workspace-member/queries/useMembersQuery';
import MenuItem, { MenuItemCounterBadge } from '#/src/components/Page/MenuItem';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';

export const SettingsSidebarMenu = () => {
  const searchParams = useSearchParams();
  const [workspace] = useWorkspace();
  const pendingWorkspacesQuery = usePendingWorkspacesQuery();
  const membersQuery = useMembersQuery();
  const connectedAccounts = workspace?.adsAccount;

  const pendingMembers = membersQuery.data?.filter((member) => member.inviteId && !member.accepted);
  const pendingWorkspaces = pendingWorkspacesQuery.data;
  const expiredDataSources = connectedAccounts?.filter((acc) => acc.expiredSession);
  const from = searchParams.get('from') || '/';

  return (
    <nav className='flex flex-1 flex-col overflow-hidden'>
      <ul className='space-y-1 flex grow flex-col gap-2 mx-2.5'>
        <h6 className='text-xs font-medium leading-6 text-gray-500 mx-2'>Workspace</h6>
        <ul role='list' className='space-y-1 flex flex-col gap-2'>
          <MenuItem
            icon={UsersIcon}
            name='Members'
            replace
            href={`/settings/members?from=${from}`}
            notification={Boolean(pendingMembers?.length)}
            badge={<MenuItemCounterBadge count={pendingMembers?.length} />}
          />
          <MenuItem
            icon={SignalIcon}
            name='Data sources'
            replace
            href={`/settings/datasources?from=${from}`}
            notification={Boolean(expiredDataSources?.length)}
            badge={<MenuItemCounterBadge count={expiredDataSources?.length} />}
          />
          <MenuItem
            icon={CubeIcon}
            name='Custom dimensions'
            replace
            href={`/settings/custom-dimensions?from=${from}`}
            // badge={
            //   <MenuItemCounterBadge>{customDimensionsQuery.data?.length}</MenuItemCounterBadge>
            // }
          />
          <SubscriptionMenuItems />
        </ul>

        <h6 className='text-xs font-medium leading-6 text-gray-500 mt-2 mx-2'>Account</h6>
        <ul role='list' className='space-y-1 flex flex-col gap-2'>
          <MenuItem
            replace
            icon={UserCircleIcon}
            name='Profile'
            href={`/settings/profile?from=${from}`}
          />
          <MenuItem
            icon={UserGroupIcon}
            replace
            name='Workspaces'
            href={`/settings/workspaces?from=${from}`}
            notification={Boolean(pendingWorkspaces?.length)}
            badge={<MenuItemCounterBadge count={pendingWorkspaces?.length} />}
          />
        </ul>
      </ul>
    </nav>
  );
};
