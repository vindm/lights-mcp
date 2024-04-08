'use client';
import { Bars3Icon } from '@heroicons/react/24/outline';
import { useSearchParams } from 'next/navigation';
import React, { Suspense, useState } from 'react';
import { classNames, useResizableElement } from '#/packages/ui';
import Logo from '#/src/assets/logo.svg';
import { PageFallback } from '#/src/components/Page/PageFallback';
import { PageMain } from '#/src/components/Page/PageLayout/PageMain';
import { DesktopSidebar } from '../DesktopSidebar';
import { MobileSidebar } from '../MobileSidebar';

interface PageLayoutProps {
  children: React.ReactNode;
  from?: string;
  withFrom?: boolean;
  sidebarWidth?: string;
  desktopSidebar?: React.ReactNode;
  mobileSidebar?: React.ReactNode;
}

export const LayoutContext = React.createContext<{
  sidebarWidth: number;
  closeSidebar: () => void;
}>(null);

export default function PageLayout(props: PageLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const searchParams = useSearchParams();
  const fromParam = searchParams.get('from') || '/';

  const {
    children,
    sidebarWidth,
    withFrom,
    from = withFrom ? fromParam : undefined,
    desktopSidebar,
    mobileSidebar = desktopSidebar
  } = props;

  const { width, isResizing, handleHandlerMouseDown } = useResizableElement({
    minWidth: 180,
    defaultWidth: sidebarWidth || 260,
    maxWidth: 550,
    direction: 'right',
    cookieKey: 'nav-sidebar-width'
  });

  return (
    <LayoutContext.Provider
      value={{
        sidebarWidth: width,
        closeSidebar: () => setSidebarOpen(false)
      }}
    >
      <div className={'h-screen'}>
        {mobileSidebar ? (
          <MobileSidebar from={from} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
            {mobileSidebar}
          </MobileSidebar>
        ) : null}

        {desktopSidebar ? (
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
        ) : null}

        <div className='max-lg:!pl-0 min-h-full' style={{ paddingLeft: `${width}px` }}>
          <div className='sticky top-0 z-30 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8 lg:hidden'>
            <div className='relative flex flex-1'>
              <a href={'/'}>
                <img className='h-8 w-auto' src={Logo.src} alt='Your Company' />
              </a>
            </div>
            <div className='h-6 w-px bg-gray-200 lg:hidden' aria-hidden='true' />

            <div className={'flex justify-end'}>
              <button
                type='button'
                className='p-2.5 text-gray-700 lg:hidden'
                onClick={() => setSidebarOpen(true)}
              >
                <span className='sr-only'>Open sidebar</span>
                <Bars3Icon className='h-6 w-6' aria-hidden='true' />
              </button>
            </div>
          </div>

          <PageMain>{children}</PageMain>
        </div>
      </div>
    </LayoutContext.Provider>
  );
}
