'use client';

import { Cog8ToothIcon, HomeIcon, MegaphoneIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { useFlag } from '@unleash/nextjs';
import { usePathname } from 'next/navigation';
import React from 'react';
import MenuItem from '#/src/components/Page/MenuItem';
import { useReditus } from '#/src/hooks/useReditus';
import { MenuItemCreateNew } from './MenuItemCreateNew';

export const MenuItems = () => {
  const pathname = usePathname();
  const { showReferralProgram, isLoading: isReditusLoading } = useReditus();

  const withResearch = useFlag('superads.ai-research.enabled');

  return (
    <ul role='list' className='flex flex-col gap-1 mx-2.5'>
      <MenuItem name='Home' href='/' icon={HomeIcon} />
      {withResearch ? (
        <MenuItem
          name='Research'
          href='/research'
          icon={SparklesIcon}
          current={pathname.startsWith('/research')}
        />
      ) : null}
      <MenuItem
        name='Settings'
        href={`/settings/workspace-members`}
        withFrom
        icon={Cog8ToothIcon}
        current={pathname.startsWith('/settings')}
        data-userflow-id='settings-workspace-members'
      />
      <MenuItem
        name='Refer and earn'
        href={'#'}
        icon={MegaphoneIcon}
        current={false}
        onClick={() => {
          showReferralProgram();
        }}
        isLoading={isReditusLoading}
      />

      <MenuItemCreateNew />
    </ul>
  );
};
