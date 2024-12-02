'use client';
import React from 'react';
import { UpgradePromo } from '#/packages/subscription/components/UpgradePromo';
import { MenuContentItems } from './MenuContentItems';
import { MenuItems } from './MenuItems';

export const SidebarMenu = () => {
  return (
    <div className='h-full flex flex-1 flex-col overflow-hidden'>
      <nav className='h-full flex flex-1 flex-col gap-y-4'>
        <MenuItems />
        <MenuContentItems />

        <UpgradePromo />
      </nav>
    </div>
  );
};
