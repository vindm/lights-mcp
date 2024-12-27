'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import React, { Dispatch, createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { ChatWithDataWidget } from '#/packages/ai-copilot/components/ChatWithData';
import { CopilotTypeProvider } from '#/packages/ai-copilot/hooks/useCopilotTypeContext';
import { CopilotType } from '#/packages/ai-copilot/types';
import { useAnalytics } from '#/packages/analytics';
import { isFolderContentItem } from '#/packages/content-item';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { findParentPath } from '#/packages/content-item/utils';
import { ResizeHandler, useResizableElement } from '#/packages/ui';
import { useWorkspaceListener } from '#/packages/workspace/hooks/useWorkspaceListener';
import { MobileHeader } from '#/src/components/Page/PageLayout/MobileHeader';
import { PageMain } from '#/src/components/Page/PageLayout/PageMain';
import layoutStyles from './layout.module.css';
import { DesktopSidebar } from '../Sidebar/DesktopSidebar';

interface PageLayoutProps {
  children: React.ReactNode;
  from?: string;
  withFrom?: boolean;
  sidebarWidth?: string;
  desktopSidebar?: React.ReactNode;
  mobileSidebar?: React.ReactNode;
}

export const LayoutContext = createContext<{
  sidebarWidth?: number;
  rightSidebarWidth?: number;
  sidebarOpen?: boolean;
  setSidebarOpen?(sidebarOpen: boolean): void;
  toggleScroll?(enabled: boolean): void;
  openedFolders?: Record<string, boolean>;
  setOpenedFolders?: Dispatch<React.SetStateAction<Record<string, boolean>>>;
} | null>(null);

export const AICopilotContext = createContext<{
  isChatOpen?: boolean;
  toggleChat: (isOpen: boolean) => void;
  init: (opts: any) => void;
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
  const { sidebarContentItems, contentItems } = useContentItems({});
  const firstFolderId = sidebarContentItems?.find((it) => isFolderContentItem(it))?.id;
  const [openedFolders, setOpenedFolders] = useState<Record<string, boolean>>(
    firstFolderId
      ? {
          [firstFolderId]: true
        }
      : {}
  );

  const searchParams = useSearchParams();
  const fromParam = searchParams?.get('from') || '/';

  const {
    children,
    sidebarWidth: defaultSidebarWidth,
    withFrom,
    from = withFrom ? fromParam : undefined,
    desktopSidebar,
    mobileSidebar = desktopSidebar
  } = props;

  const {
    handlerRef,
    value: sidebarWidth,
    isResizing,
    handleHandlerPointerDown,
    toggleSidebar,
    hiddenSidebar
  } = useResizableElement({
    minValue: 180,
    defaultValue: (defaultSidebarWidth && Number(defaultSidebarWidth)) || 260,
    maxValue: 550,
    direction: 'right',
    cookieKey: 'nav-sidebar-width'
  });

  const {
    ref: rightSidebarRef,
    handlerRef: rightSidebarHandlerRef,
    value: rightSidebarWidth,
    isResizing: isRightSidebarResizing,
    handleHandlerPointerDown: handleRightSidebarHandlerPointerDown
  } = useResizableElement({
    minValue: 400,
    defaultValue: (defaultSidebarWidth && Number(defaultSidebarWidth)) || 450,
    maxValue: 800,
    direction: 'left',
    storageKey: 'right-sidebar-width'
  });

  const layoutContextValue = useMemo(
    () => ({
      toggleScroll,
      sidebarWidth,
      rightSidebarWidth,
      sidebarOpen,
      setSidebarOpen,
      openedFolders,
      setOpenedFolders,
      toggleSidebar,
      hiddenSidebar
    }),
    [sidebarWidth, rightSidebarWidth, sidebarOpen, openedFolders, toggleSidebar, hiddenSidebar]
  );

  const analytics = useAnalytics();
  const [chatOpen, _setChatOpen] = useState(false);
  const setChatOpen = useCallback(
    (isOpen: boolean) => {
      _setChatOpen(isOpen);

      if (!chatOpen && isOpen) {
        analytics.track('ai-copilot.opened');
        document.body.classList.add('has-sidebar');
      } else if (chatOpen && !isOpen) {
        analytics.track('ai-copilot.closed');
        document.body.classList.remove('has-sidebar');
      }
    },
    [chatOpen, analytics]
  );
  const aiCopilotContextValue = useMemo(
    () => ({
      toggleChat: setChatOpen,
      isChatOpen: chatOpen,
      init: (opts: any) => {
        console.log('init', opts);
      }
    }),
    [chatOpen, setChatOpen]
  );

  useEffect(() => {
    toggleScroll(!sidebarOpen);
  }, [sidebarOpen]);

  const pathname = usePathname();
  useEffect(() => {
    if (!pathname.startsWith('/report')) {
      setChatOpen(false);
    }
  }, [pathname]);

  useWorkspaceListener();

  useEffect(() => {
    const match = pathname.match(/\/(report|board)\/([^/]+)/);

    if (match) {
      const id = match[2];
      const parentPath = findParentPath(id, contentItems);

      const updatedOpenedFolders = {
        ...openedFolders,
        ...parentPath.reduce((acc: Record<string, boolean>, key) => {
          acc[key] = true;

          return acc;
        }, {})
      };

      const updatedOpenedFoldersString = JSON.stringify(updatedOpenedFolders);
      const openedFoldersString = JSON.stringify(openedFolders);

      if (updatedOpenedFoldersString !== openedFoldersString) {
        setOpenedFolders(updatedOpenedFolders);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, openedFolders]);

  return (
    <LayoutContext.Provider value={layoutContextValue}>
      <AICopilotContext.Provider value={aiCopilotContextValue}>
        <div className={'h-screen'}>
          {desktopSidebar ? (
            <aside
              data-test-id={'page-sidebar'}
              className='hidden lg:fixed lg:inset-y-0 lg:z-10 lg:flex lg:flex-col transition-all'
              style={{ width: `${sidebarWidth}px` }}
            >
              <DesktopSidebar from={from} toggleSidebar={toggleSidebar}>
                {desktopSidebar}
              </DesktopSidebar>

              {!hiddenSidebar && (
                <ResizeHandler
                  ref={handlerRef}
                  className={layoutStyles.pageLayout__resizer}
                  isResizing={isResizing}
                  orientation={'horizontal'}
                  onPointerDown={handleHandlerPointerDown}
                />
              )}
            </aside>
          ) : null}
          <div
            data-test-id={'page-main'}
            className='max-lg:!pl-0 h-screen flex-1 overflow-y-auto transition-all'
            style={{
              paddingLeft: `${sidebarWidth}px`,
              paddingRight: chatOpen ? `${rightSidebarWidth}px` : '0px'
            }}
          >
            <MobileHeader
              mobileSidebar={mobileSidebar}
              from={from}
              sidebarOpen={sidebarOpen}
              setSidebarOpen={setSidebarOpen}
            />

            <PageMain>{children}</PageMain>
          </div>
          {chatOpen ? (
            <aside
              ref={rightSidebarRef}
              className={'hidden md:flex md:fixed inset-y-0 right-0 z-20'}
              style={{ width: `${rightSidebarWidth}px` }}
            >
              <CopilotTypeProvider copilotType={CopilotType.REPORT}>
                <ChatWithDataWidget onClose={() => setChatOpen(false)} />
              </CopilotTypeProvider>
              <ResizeHandler
                ref={rightSidebarHandlerRef}
                className={layoutStyles.pageLayout__right_sidebar_resizer}
                isResizing={isRightSidebarResizing}
                orientation={'horizontal'}
                onPointerDown={handleRightSidebarHandlerPointerDown}
              />
            </aside>
          ) : null}
        </div>
      </AICopilotContext.Provider>
    </LayoutContext.Provider>
  );
}
