'use client';

import { Cog8ToothIcon, HomeIcon } from '@heroicons/react/24/outline';
import React from 'react';
import MenuItem from '#/src/components/Page/MenuItem';

export const MenuItems = () => {
  return (
    <ul role='list' className='flex flex-col gap-1 mx-2.5'>
      <MenuItem name='Home' href='/' icon={HomeIcon} />
      <MenuItem
        name='Settings & members'
        href={`/settings/members`}
        withFrom
        icon={Cog8ToothIcon}
        data-userflow-id='settings-members'
      />
    </ul>
  );
};
