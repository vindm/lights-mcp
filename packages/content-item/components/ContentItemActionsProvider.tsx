'use client';

import { usePathname } from 'next/navigation';
import React, { Dispatch, ReactNode, createContext, useContext, useEffect, useState } from 'react';
import { ContentItemDeleteModal } from '#/packages/content-item/components/ContentItemDeleteModal';
import { ContentItemUpdateModal } from '#/packages/content-item/components/ContentItemUpdateModal';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';
import { ContentItemLimitModalV2 } from './ContentItemLimitModalV2';
import { ContentItemMoveModal } from './ContentItemMoveModal';
import { useContentItems } from '../hooks/useContentItems';
import { findParentPath, isFolderContentItem } from '../utils';

type ActionAndContentItemType = {
  name: string;
  id: string;
  isFolder: boolean;
  action: 'rename' | 'delete' | 'move';
  description?: string;
};

type ContentItemActionsContextType = {
  actionAndContentItem: ActionAndContentItemType | undefined;
  setActionAndContentItem: React.Dispatch<
    React.SetStateAction<ActionAndContentItemType | undefined>
  >;
  paywallTrigger: (key: PAYWALL_TYPE) => void;
  openedFolders?: Record<string, boolean>;
  setOpenedFolders?: Dispatch<React.SetStateAction<Record<string, boolean>>>;
};

const ContentItemActionsContext = createContext<ContentItemActionsContextType | undefined>(
  undefined
);

export const ContentItemActionsProvider: React.FC<{
  children: ReactNode;
}> = ({ children }) => {
  const pathname = usePathname();
  const [actionAndContentItem, setActionAndContentItem] = useState<ActionAndContentItemType>();
  const [paywallType, setPaywallType] = useState<PAYWALL_TYPE | undefined>(undefined);
  const { sidebarContentItems, contentItems } = useContentItems({});
  const firstFolderId = sidebarContentItems?.find((it) => isFolderContentItem(it))?.id;
  const [openedFolders, setOpenedFolders] = useState<Record<string, boolean>>(
    firstFolderId
      ? {
          [firstFolderId]: true
        }
      : {}
  );
  const paywallTrigger = (type?: PAYWALL_TYPE) => {
    setPaywallType(type);
  };

  const onClose = () => {
    setActionAndContentItem(undefined);
  };

  useEffect(() => {
    const match = pathname?.match(/\/(report|board)\/([^/]+)/);

    if (match) {
      const id = match[2];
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
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, openedFolders]);

  return (
    <ContentItemActionsContext.Provider
      value={{
        actionAndContentItem,
        setActionAndContentItem,
        paywallTrigger,
        openedFolders,
        setOpenedFolders
      }}
    >
      {actionAndContentItem?.action === 'rename' && <ContentItemUpdateModal onClose={onClose} />}
      {actionAndContentItem?.action === 'delete' && <ContentItemDeleteModal onClose={onClose} />}
      {actionAndContentItem?.action === 'move' && <ContentItemMoveModal onClose={onClose} />}

      {Boolean(paywallType) && (
        <ContentItemLimitModalV2
          paywallType={paywallType}
          onClose={() => setPaywallType(undefined)}
        />
      )}

      {children}
    </ContentItemActionsContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useContentItemsActionsContext = (): ContentItemActionsContextType => {
  const context = useContext(ContentItemActionsContext);

  if (!context) {
    throw new Error(
      'useContentItemsActionsContext must be used within a ContentItemActionsProvider'
    );
  }

  return context;
};
