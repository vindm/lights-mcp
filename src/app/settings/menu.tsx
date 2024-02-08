'use client';

import React from 'react';
import { UsersIcon } from '@heroicons/react/24/outline';
import { SignalIcon, UserCircleIcon, VariableIcon } from '@heroicons/react/20/solid';
import MenuItem from '#/src/components/Page/MenuItem';
import WorkspaceDropdown from '#/src/components/workspace/WorkspaceDropdown';

export const SettingsSidebarMenu = (props) => (
  <nav className='flex flex-1 flex-col'>
    <ul role='list' className='space-y-1 flex grow flex-col gap-2 mx-6'>
      <div className='text-xs font-semibold leading-6 text-gray-400 mt-2'>Profile</div>
      <MenuItem icon={UserCircleIcon} name='My profile' href='/settings/profile' />
      <div>
        <div className='flex-1 text-xs font-semibold leading-6 text-gray-400 mt-4'>Workspace</div>
      </div>
      <MenuItem icon={UsersIcon} name='Members' href='/settings/members' />
      {/*<MenuItem icon={AdjustmentsHorizontalIcon} name="Workspace settings"
                                                  href="/settings/workspace"/>
      <MenuItem icon={VariableIcon} name='Custom breakdowns' href='/settings/custom-breakdowns' />
      */}
      <MenuItem icon={SignalIcon} name='Data sources' href='/settings/datasources' />
    </ul>
    <div className={'m-6'}>
      <WorkspaceDropdown disableOptions={true} />
    </div>
  </nav>
);
