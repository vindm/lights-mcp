'use client';

import {
  Cog8ToothIcon,
  HomeIcon,
  MegaphoneIcon,
  PlusCircleIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
import { useFlag } from '@unleash/nextjs';
import { usePathname, useRouter } from 'next/navigation';
import React, { useCallback } from 'react';
import { ContentItem } from '#/packages/content-item';
import { useCreateContentItems } from '#/packages/content-item/hooks/useCreateContentItems';
import MenuItem from '#/src/components/Page/MenuItem';
import { useReditus } from '#/src/hooks/useReditus';

export const MenuItems = () => {
  const navigate = useRouter();
  const pathname = usePathname();
  const { showReferralProgram, isLoading: isReditusLoading } = useReditus();

  const { createContentItem, isContentItemCreating } = useCreateContentItems({
    source: 'create-board-menu-item',
    onCreated: useCallback((data: ContentItem) => navigate.push('/board/' + data.id), [navigate])
  });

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
