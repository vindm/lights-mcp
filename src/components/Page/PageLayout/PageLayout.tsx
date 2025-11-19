'use client';

import classNames from 'classnames';
import dynamic from 'next/dynamic';
import { usePathname, useSearchParams } from 'next/navigation';
import React, {
  Dispatch,
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { useStopSyncingNotification } from '#/packages/ads-account/hooks/useStopSyncingNotification';
import { CopilotTypeProvider } from '#/packages/ai-copilot/hooks/useCopilotTypeContext';
import { CopilotType } from '#/packages/ai-copilot/types';
import { useAnalytics } from '#/packages/analytics';
import { isFolderContentItem } from '#/packages/content-item';
import { UpcomingLimitUpdateModal } from '#/packages/content-item/components/UpcomingLimitUpdateModal';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { findParentPath } from '#/packages/content-item/utils';
import { UpgradePromoModal } from '#/packages/subscription/components/UpgradePromoModal';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { ResizeHandler, Spinner, useResizableElement } from '#/packages/ui';
import { useWorkspaceListener } from '#/packages/workspace/hooks/useWorkspaceListener';
import { MobileHeader } from '#/src/components/Page/PageLayout/MobileHeader';
import { PageMain } from '#/src/components/Page/PageLayout/PageMain';
import { useChurnkeyFailedPayment } from '#/src/libs/churnkey/useChurnkeyFailedPayment';
import { useUserflow } from '#/src/libs/userflow/useUserflow';
import { AdminWarning } from './AdminWarning';
import layoutStyles from './layout.module.css';
import { useToggleSidebar } from './useToggleSidebar';
import { NavButton } from '../../NavButton';
import { DesktopSidebar } from '../Sidebar/DesktopSidebar';

const LazyCopilotChat = dynamic(
  () => import('#/packages/ai-copilot/components/CopilotChat').then((mod) => mod.CopilotChat),
  {
    loading: () => (
      <div className={'flex w-full h-full justify-center items-center'}>
        <Spinner size={'lg'} className={'m-4'} />
      </div>
    )
  }
);

interface PageLayoutProps {
  children: React.ReactNode;
  from?: string;
  withFrom?: boolean;
  workspaceBelongsToUser?: boolean;
  sidebarWidth?: string;
  mainClassName?: string;
  mainWrapClassName?: string;
  desktopSidebar?: React.ReactNode;
  mobileSidebar?: React.ReactNode;
  initialHiddenSidebar?: string;
}

export const LayoutContext = createContext<{
  sidebarWidth?: number;
  rightSidebarWidth?: number;
  sidebarOpen?: boolean;
  setSidebarOpen?(sidebarOpen: boolean): void;
  toggleScroll?(enabled: boolean): void;
  openedFolders?: Record<string, boolean>;
  setOpenedFolders?: Dispatch<React.SetStateAction<Record<string, boolean>>>;
  hiddenSidebar?: boolean;
} | null>(null);

export const AICopilotContext = createContext<{
  isChatOpen?: boolean;
  toggleChat: (isOpen: boolean) => void;
  init: (opts: any) => void;
} | null>(null);

const toggleScroll = (enabled: boolean) => {
  if (!enabled) {
    document.body.classList.add('no-scroll');
  } else {
    document.body.classList.remove('no-scroll');
  }
};

export default function PageLayout(props: PageLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { mainClassName, mainWrapClassName } = props;
  const { sidebarContentItems, contentItems, contentItemsMap } = useContentItems({});
  const firstFolderId = sidebarContentItems?.find((it) => isFolderContentItem(it))?.id;
  const [openedFolders, setOpenedFolders] = useState<Record<string, boolean>>(
    firstFolderId
      ? {
          [firstFolderId]: true
        }
      : {}
  );

  const searchParams = useSearchParams();
  const fromParam = searchParams?.get('from') ?? '/';

  const {
    children,
    sidebarWidth: defaultSidebarWidth,
    withFrom,
    from = withFrom ? fromParam : undefined,
    desktopSidebar,
    mobileSidebar = desktopSidebar,
    initialHiddenSidebar,
    workspaceBelongsToUser
  } = props;

  const {
    handlerRef,
    value: resizeableSidebarWidth,
    isResizing,
    handleHandlerPointerDown
  } = useResizableElement({
    minValue: 180,
    defaultValue: (defaultSidebarWidth && Number(defaultSidebarWidth)) || 260,
    maxValue: 550,
    direction: 'right',
    cookieKey: 'nav-sidebar-width'
  });

  const { sidebarWidth, isHiddenSidebar, toggleSidebar } = useToggleSidebar({
    resizeableSidebarWidth,
    initialHiddenSidebar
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
      hiddenSidebar: isHiddenSidebar
    }),
    [sidebarWidth, rightSidebarWidth, sidebarOpen, openedFolders, toggleSidebar, isHiddenSidebar]
  );

  const analytics = useAnalytics();
  const { subscription } = useSubscription();
  const [chatOpen, _setChatOpen] = useState(false);
  const sidebarOpenBeforeChatOpenRef = useRef(sidebarOpen);
  const setChatOpen = useCallback(
    (isOpen: boolean) => {
      _setChatOpen(isOpen);

      if (typeof isOpen === 'function') {
        isOpen = isOpen(chatOpen);
      }

      if (!chatOpen && isOpen) {
        analytics.track('ai-copilot.opened');
        document.body.classList.add('has-sidebar');
        sidebarOpenBeforeChatOpenRef.current = !isHiddenSidebar;
        if (!isHiddenSidebar) {
          toggleSidebar({ temporary: true });
        }
      } else if (chatOpen && !isOpen) {
        analytics.track('ai-copilot.closed');
        document.body.classList.remove('has-sidebar');
        if (sidebarOpenBeforeChatOpenRef.current && isHiddenSidebar) {
          toggleSidebar({ temporary: true });
        }
      }
    },
    [chatOpen, isHiddenSidebar, toggleSidebar, analytics]
  );
  const aiCopilotContextValue = useMemo(
    () => ({
      toggleChat: setChatOpen,
      isChatOpen: chatOpen,
      init: (opts: any) => {
        // eslint-disable-next-line no-console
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
  useUserflow();
  useStopSyncingNotification();
  useChurnkeyFailedPayment();

  const [isReportBlocked, setIsReportBlocked] = useState(false);

  useEffect(() => {
    const match = pathname.match(/\/(report|board)\/([^/]+)/);

    if (match) {
      const id = match[2];

      if (id) {
        const isBlocked = Boolean(contentItemsMap?.get(id)?.blocked);
        setIsReportBlocked(isBlocked);

        toggleScroll(!isBlocked);
      }

      const parentPath = findParentPath(id, contentItems);

      if (!parentPath.some((key) => !openedFolders[key])) {
        return;
      }

      const updatedOpenedFolders = {
        ...openedFolders,
        ...parentPath.reduce((acc: Record<string, boolean>, key) => {
          acc[key] = true;

          return acc;
        }, {})
      };

      setOpenedFolders(updatedOpenedFolders);
    } else {
      setIsReportBlocked(false);
    }
  }, [pathname, openedFolders, contentItems, contentItemsMap]);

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
              <DesktopSidebar
                from={from}
                toggleSidebar={toggleSidebar}
                className={isHiddenSidebar ? 'border-r-0' : ''}
              >
                {desktopSidebar}
              </DesktopSidebar>

              {!isHiddenSidebar && (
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
            className={classNames(
              'max-lg:!pl-0 min-h-full flex flex-col flex-1 transition-all relative max-md:!pr-0',
              mainWrapClassName
            )}
            style={{
              paddingLeft: `${sidebarWidth}px`,
              paddingRight: chatOpen ? `${rightSidebarWidth}px` : '0px',
              overflow: isReportBlocked ? 'hidden' : undefined
            }}
          >
            {isReportBlocked ? (
              <div
                className='absolute top-0 bottom-0 z-[100000] max-lg:!left-0 max-lg:!w-full  bg-gradient-to-t from-white to-transparent from-35% h-screen flex items-end justify-center backdrop-blur-[5px]'
                style={{ left: `${sidebarWidth}px`, width: `calc(100% - ${sidebarWidth}px)` }}
              >
                <div className='flex gap-5 flex-col w-full items-center justify-center text-center px-24 py-16'>
                  <span className='text-2xl font-medium'>
                    Upgrade to have access to locked reports
                  </span>
                  <p>
                    Your Free plan has a {subscription?.limits.reports}-report limit. Upgrade to
                    unlock unlimited reports, AI-powered breakdowns, longer date ranges and full
                    access to all Pro features.
                  </p>

                  <NavButton
                    color={'primary'}
                    weight={'solid'}
                    size={'xl'}
                    className={'px-14 w-fit mt-1'}
                    to={'/settings/upgrade'}
                  >
                    Upgrade now
                  </NavButton>
                </div>
              </div>
            ) : null}

            {workspaceBelongsToUser ? null : <AdminWarning />}

            <MobileHeader
              mobileSidebar={mobileSidebar}
              from={from}
              sidebarOpen={sidebarOpen}
              setSidebarOpen={setSidebarOpen}
            />

            <PageMain
              className={classNames(
                pathname.startsWith('/research') ? '' : 'p-4 lg:px-10 lg:pt-4 pb-6',
                isReportBlocked ? 'overflow-hidden' : mainClassName
              )}
            >
              {children}
            </PageMain>
          </div>
          {chatOpen ? (
            <aside
              ref={rightSidebarRef}
              className={'hidden md:flex md:fixed inset-y-0 right-0 z-20'}
              style={{ width: `${rightSidebarWidth}px` }}
            >
              <CopilotTypeProvider copilotType={CopilotType.REPORT}>
                <LazyCopilotChat onClose={() => setChatOpen(false)} />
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
        <UpgradePromoModal />
        <UpcomingLimitUpdateModal />
      </AICopilotContext.Provider>
    </LayoutContext.Provider>
  );
}
