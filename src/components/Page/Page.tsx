'use client';
import React, { useState } from 'react';
import { cookies } from 'next/headers';
import { useSearchParams } from 'next/navigation';
import { classNames, useResizableElement } from '#/packages/ui';
import { Bars3Icon } from '@heroicons/react/24/outline';
import { MobileSidebar } from './MobileSidebar';
import { DesktopSidebar } from './DesktopSidebar';
import { SidebarMenu } from '#/src/app/menu';

interface ApplicationShellProps {
  children: React.ReactNode;
  from?: string;
  withFrom?: boolean;
  desktopSidebar?: React.ReactNode;
  mobileSidebar?: React.ReactNode;
}

const getInitialSidebarWidth = () => {
  return typeof window === 'undefined' && cookies().get('nav-sidebar-width')?.value;
};

export default function Page(props: ApplicationShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const searchParams = useSearchParams();
  const fromParam = searchParams.get('from') || '/';

  const {
    children,
    withFrom,
    from = withFrom ? fromParam : undefined,
    desktopSidebar = <SidebarMenu />,
    mobileSidebar = desktopSidebar
  } = props;

  const { width, isResizing, handleHandlerMouseDown } = useResizableElement({
    minWidth: 180,
    defaultWidth: getInitialSidebarWidth() || 260,
    maxWidth: 550,
    direction: 'right',
    cookieKey: 'nav-sidebar-width'
  });

  return (
    <div>
      <MobileSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
        {mobileSidebar}
      </MobileSidebar>

      <div
        className='hidden lg:fixed lg:inset-y-0 lg:z-10 lg:flex lg:flex-col'
        style={{ width: `${width}px` }}
      >
        <DesktopSidebar from={from}>{desktopSidebar}</DesktopSidebar>
        <div
          className={classNames(
            'absolute top-0 right-0 bottom-0 w-1 cursor-col-resize select-none touch-none hover:bg-primary-5 transition',
            isResizing ? 'bg-primary-5' : 'bg-transparent'
          )}
          onMouseDown={handleHandlerMouseDown}
        />
      </div>

      <div className='max-lg:!pl-0' style={{ paddingLeft: `${width}px` }}>
        <div className='sticky top-0 z-10 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8 lg:hidden'>
          <button
            type='button'
            className='-m-2.5 p-2.5 text-gray-700 lg:hidden'
            onClick={() => setSidebarOpen(true)}
          >
            <span className='sr-only'>Open sidebar</span>
            <Bars3Icon className='h-6 w-6' aria-hidden='true' />
          </button>

          {/* Separator */}
          <div className='h-6 w-px bg-gray-200 lg:hidden' aria-hidden='true' />

          <div className='flex flex-1 gap-x-4 self-stretch lg:gap-x-6'>
            <div className='relative flex flex-1'></div>
          </div>
        </div>

        <main className='bg-white p-6 lg:p-10'>{children}</main>
      </div>
    </div>
  );
}
