'use client';

import { PlusCircleIcon } from '@heroicons/react/24/outline';
import React from 'react';
import MenuItem from '#/src/components/Page/MenuItem';

export const MenuItems = () => {
  return (
    <ul role='list' className='flex flex-col gap-1 mx-2.5'>
      <MenuItem
        name='New research'
        href='/research'
        icon={PlusCircleIcon}
        iconProps={{ className: 'size-5' }}
        buttonClassName={'text-primary-800'}
      />
    </ul>
  );
};
