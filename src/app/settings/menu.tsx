'use client';

import { SignalIcon } from '@heroicons/react/20/solid';
import { CubeIcon, UserCircleIcon, UserGroupIcon, UsersIcon } from '@heroicons/react/24/outline';
import React from 'react';
import MenuItem from '#/src/components/Page/MenuItem';
import WorkspaceDropdown from '#/src/components/workspace/WorkspaceDropdown';

export const SettingsSidebarMenu = () => {
  return (
    <nav className='flex flex-1 flex-col overflow-hidden'>
      <ul className='space-y-1 flex grow flex-col gap-2 mx-6'>
        <h6 className='text-xs font-semibold leading-6 text-gray-400'>Workspace</h6>
        <ul role='list' className='space-y-1 flex flex-col gap-2'>
          <MenuItem icon={UsersIcon} name='Members' href='/settings/members' />
          <MenuItem icon={SignalIcon} name='Data sources' href='/settings/datasources' />
          <MenuItem icon={CubeIcon} name='Custom dimensions' href='/settings/custom-dimensions' />
        </ul>

        <h6 className='text-xs font-semibold leading-6 text-gray-400 mt-2'>Account</h6>
        <ul role='list' className='space-y-1 flex flex-col gap-2'>
          <MenuItem icon={UserCircleIcon} name='Profile' href='/settings/profile' />
          <MenuItem icon={UserGroupIcon} name='Workspaces' href='/settings/workspaces' />
        </ul>
      </ul>
      <div className={'m-6'}>
        <WorkspaceDropdown disableOptions={true} />
      </div>
    </nav>
  );
};
