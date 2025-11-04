'use client';

import {
  Cog8ToothIcon,
  HomeIcon,
  MegaphoneIcon,
  PlusCircleIcon
} from '@heroicons/react/24/outline';
import { usePathname, useRouter } from 'next/navigation';
import React, { useCallback } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { ContentItem } from '#/packages/content-item';
import { useCreateContentItems } from '#/packages/content-item/hooks/useCreateContentItems';
import MenuItem from '#/src/components/Page/MenuItem';

export const MenuItems = () => {
  const navigate = useRouter();
  const pathname = usePathname();
  const analytics = useAnalytics();

  const { createContentItem, isContentItemCreating } = useCreateContentItems({
    source: 'create-board-menu-item',
    onCreated: useCallback((data: ContentItem) => navigate.push('/board/' + data.id), [navigate])
  });

  return (
    <ul role='list' className='flex flex-col gap-1 mx-2.5'>
      <MenuItem name='Home' href='/' icon={HomeIcon} />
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
        href='https://superadsprogram.tolt.io/'
        icon={MegaphoneIcon}
        target={'_blank'}
        current={false}
        onClick={() => {
          analytics.track('tolt.click');
        }}
      />

      <MenuItem
        name='Create board'
        icon={PlusCircleIcon}
        current={false}
        onClick={() => createContentItem({ isFolder: true })}
        isLoading={isContentItemCreating}
      />
    </ul>
  );
};
