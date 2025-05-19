'use client';

import { Cog8ToothIcon, HomeIcon, MegaphoneIcon } from '@heroicons/react/24/outline';
import { usePathname } from 'next/navigation';
import React from 'react';
import { useAnalytics } from '#/packages/analytics';
import MenuItem from '#/src/components/Page/MenuItem';

export const MenuItems = () => {
  const pathname = usePathname();
  const analytics = useAnalytics();

  return (
    <ul role='list' className='flex flex-col gap-1 mx-2.5'>
      <MenuItem name='Home' href='/' icon={HomeIcon} />
      <MenuItem
        name='Settings'
        href={`/settings/members`}
        withFrom
        icon={Cog8ToothIcon}
        current={pathname.startsWith('/settings')}
        data-userflow-id='settings-members'
      />
      <MenuItem
        name='Refer and earn'
        href='https://superadsprogram.tolt.io/'
        icon={MegaphoneIcon}
        target={'_blank'}
        current={false}
        onClick={() => {
          analytics.track('tolt.click');
        }}
      />
    </ul>
  );
};
