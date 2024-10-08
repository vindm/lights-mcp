'use client';
import React from 'react';
import { SupersidePromo } from '#/src/components/Page/Sidebar/SupersidePromo/SupersidePromo';

export const MenuPromo = () => (
  <div className={'px-4 mt-auto mb-0 relative'}>
    <div
      className={
        'absolute top-0 left-0 -translate-y-full w-[calc(100%_-_8px)] h-8 bg-gradient-to-b from-transparent via-neutral-1 to-neutral-1 from-0% via-50% to-100%'
      }
    />

    <div className={'relative bg-neutral-1 px-1 pb-5 pt-0'}>
      <SupersidePromo />
    </div>
  </div>
);
