'use client';
import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import classNames from 'classnames';
import { Bars3Icon, Cog8ToothIcon, HomeIcon } from '@heroicons/react/24/outline';
import { useResizableElement } from '#/src/hooks/useResizableElement';
import WorkspaceDropdown from '../workspace/WorkspaceDropdown';
import ReportMenu from '../ReportMenu/ReportMenu';
import { MobileSidebar } from './MobileSidebar';
import { DesktopSidebar } from './DesktopSidebar';
import MenuItem from './MenuItem';

interface ApplicationShellProps {
  children: React.ReactNode;
  from?: string;
  desktopSidebar?: React.ReactNode;
  mobileSidebar?: React.ReactNode;
}

export const DesktopNavigation = () => {
  const pathname = usePathname();

  return (
    <div className={'flex flex-1 flex-col overflow-hidden'}>
      <nav className='flex flex-1 flex-col overflow-hidden'>
        <ul role='list' className='space-y-1 flex flex-col gap-2 mx-6'>
          <MenuItem name='Home' href='/' icon={HomeIcon} />
          <MenuItem
            name='Settings & members'
            href={`/settings/members?from=${pathname}`}
            icon={Cog8ToothIcon}
          />
        </ul>
        <hr className={'mx-6 mt-6'} />
        <div className={'overflow-hidden flex flex-col'}>
          <div className={'mt-6 overflow-hidden'}>
            <ReportMenu />
          </div>
        </div>
      </nav>
      <div className={'m-6'}>
        <WorkspaceDropdown align={'top-left'} />
      </div>
    </div>
  );
};

export default function Page(props: ApplicationShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const {
    children,
    from,
    desktopSidebar = <DesktopNavigation />,
    mobileSidebar = desktopSidebar
  } = props;

  const { width, isResizing, handleHandlerMouseDown } = useResizableElement({
    minWidth: 220,
    defaultWidth: 320,
    maxWidth: 550,
    direction: 'right'
  });

  return (
    <>
      <div>
        <MobileSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
          {mobileSidebar}
        </MobileSidebar>

        <div className='hidden lg:flex fixed inset-y-0 z-10 flex-col' style={{ width }}>
          <DesktopSidebar from={from}>{desktopSidebar}</DesktopSidebar>
          <div
            className={classNames(
              'absolute top-0 right-0 bottom-0 w-1 cursor-col-resize select-none touch-none hover:bg-primary-5 transition',
              isResizing ? 'bg-primary-5' : 'bg-transparent'
            )}
            onMouseDown={handleHandlerMouseDown}
          />
        </div>

        <div>
          <div className='lg:hidden sticky top-0 z-10 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8'>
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

          <div className={'flex flex-1 w-full'}>
            <div className={'hidden lg:block shrink-0'} style={{ width: width }} />
            <main className='flex flex-1 overflow-hidden bg-white p-6 lg:p-10 [&>*]:w-full'>
              {children}
            </main>
          </div>
        </div>
      </div>
    </>
  );
}
