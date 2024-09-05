'use client';
import { Cog8ToothIcon, HomeIcon } from '@heroicons/react/24/outline';
import React from 'react';
import MenuItem from '#/src/components/Page/MenuItem';
import ReportMenu from '#/src/components/ReportMenu/ReportMenu';
import WorkspaceDropdown from '#/src/components/workspace/WorkspaceDropdown';

export const SidebarMenu = (props) => {
  return (
    <div className={'flex flex-1 flex-col overflow-hidden'}>
      <nav className='flex flex-1 flex-col overflow-hidden'>
        <div className={'mx-6 mb-4 sm:mt-8'}>
          <WorkspaceDropdown />
        </div>
        <ul role='list' className='space-y-1 flex flex-col gap-2 mx-6'>
          <MenuItem name='Home' href='/' icon={HomeIcon} />
          <MenuItem
            name='Settings & members'
            href={`/settings/members`}
            withFrom
            icon={Cog8ToothIcon}
          />
        </ul>
        <hr className={'mx-6 mt-6'} />
        <div className={'overflow-hidden flex flex-col'}>
          <div className={'mt-6 overflow-hidden'}>
            <ReportMenu />
          </div>
        </div>
      </nav>
    </div>
  );
};
