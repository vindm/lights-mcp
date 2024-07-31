'use client';
import { useSearchParams } from 'next/navigation';
import React, { useEffect, useMemo, useState } from 'react';
import { classNames, useResizableElement } from '#/packages/ui';
import { MobileHeader } from '#/src/components/Page/PageLayout/MobileHeader';
import { PageMain } from '#/src/components/Page/PageLayout/PageMain';
import { useWorkspaceAnalyticsListener } from '#/src/hooks/useWorkspaceAnalyticsListener';
import { DesktopSidebar } from '../Sidebar/DesktopSidebar';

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
  sidebarOpen?: boolean;
  setSidebarOpen(sidebarOpen: boolean): void;
  toggleScroll(enabled: boolean): void;
}>(null);

const toggleScroll = (enabled: boolean) => {
  if (!enabled) {
    document.body.classList.add('no-scroll');
  } else {
    document.body.classList.remove('no-scroll');
  }
};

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

  const contextValue = useMemo(
    () => ({
      toggleScroll,
      sidebarWidth: width,
      sidebarOpen,
      setSidebarOpen
    }),
    [width, sidebarOpen, setSidebarOpen]
  );

  useEffect(() => {
    toggleScroll(!sidebarOpen);
  }, [sidebarOpen]);

  useWorkspaceAnalyticsListener();

  return (
    <LayoutContext.Provider value={contextValue}>
      <div className={'h-screen'}>
        {desktopSidebar ? (
          <aside
            data-test-id={'page-sidebar'}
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
          </aside>
        ) : null}

        <div
          data-test-id={'page-main'}
          className='max-lg:!pl-0 min-h-full'
          style={{ paddingLeft: `${width}px` }}
        >
          <MobileHeader
            mobileSidebar={mobileSidebar}
            from={from}
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
          />

          <PageMain>{children}</PageMain>
        </div>
      </div>
    </LayoutContext.Provider>
  );
}
