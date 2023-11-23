import React from 'react';
import { UsersIcon } from '@heroicons/react/24/outline';
import { SignalIcon, UserCircleIcon } from '@heroicons/react/20/solid';
import MenuItem from '#/src/components/Page/MenuItem';
import WorkspaceDropdown from '#/src/components/workspace/WorkspaceDropdown';

export const DesktopSettingsSidebar = (props) => (
  <nav className='flex flex-1 flex-col'>
    <ul role='list' className='flex flex-1 flex-col gap-y-7'>
      <li>
        <ul role='list' className='space-y-1 flex flex-col gap-2'>
          <div className='flex-1 text-xs font-semibold leading-6 text-gray-400 mt-2'>Profile</div>
          <MenuItem icon={UserCircleIcon} name='My profile' href='/settings/profile' />
          <div>
            <div className='flex-1 text-xs font-semibold leading-6 text-gray-400 mt-4'>
              Workspace
            </div>
          </div>
          <WorkspaceDropdown disableOptions={true} />
          <MenuItem icon={UsersIcon} name='Members' href='/settings/members' />
          {/*<MenuItem icon={AdjustmentsHorizontalIcon} name="Workspace settings"
                                                  href="/settings/workspace"/>*/}
          <MenuItem icon={SignalIcon} name='Data sources' href='/settings/datasources' />
        </ul>
      </li>
    </ul>
  </nav>
);
