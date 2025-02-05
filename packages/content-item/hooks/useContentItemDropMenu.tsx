import {
  ArrowUpOnSquareIcon,
  ChartBarIcon,
  DocumentDuplicateIcon,
  PencilSquareIcon,
  TrashIcon,
  ViewColumnsIcon
} from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import { Dispatch, SetStateAction, useCallback, useMemo } from 'react';
import { useContentItemsActionsContext } from '#/packages/content-item/components/ContentItemActionsProvider';
import { useDuplicateContentItemMutation } from '#/packages/content-item/queries/useDuplicateContentItemMutation';
import { isFolderContentItem } from '#/packages/content-item/utils/type';
import { IMenuItemsGroup } from '#/packages/ui';
import { useOpenFolder } from '#/src/components/ReportMenu/hooks/useOpenFolder';
import { useCreateContentItems } from './useCreateContentItems';
import { ContentItem } from '../types';
import { useExportToPdf } from './useExportToPdf';

export enum ContentItemDropMenuItems {
  CREATE_REPORT = 'create-report',
  CREATE_BOARD = 'create-board',
  DUPLICATE = 'duplicate',
  DELETE = 'delete',
  MOVE_TO = 'move-to',
  RENAME = 'rename',
  EXPORT_TO_PDF = 'export-to-pdf'
}

// const defaultHiddenKeys = Object.values(ContentItemDropMenuItems);

export const useContentItemDropMenu = ({
  isFolder,
  id,
  published,
  publicKey,
  name,
  setDropOpened
}: {
  isFolder: boolean;
  id: string;
  name: string;
  setDropOpened?: Dispatch<SetStateAction<boolean>>;
  published?: boolean;
  publicKey?: string;
}) => {
  const navigate = useRouter();
  const { openFolder } = useOpenFolder();
  const { setActionAndContentItem } = useContentItemsActionsContext();
  const { mutate: duplicateContentItemMutate, isPending: isDuplicating } =
    useDuplicateContentItemMutation({
      onCreated: (data) => {
        return navigate.push(
          isFolderContentItem(data) ? `/board/${data.id}` : `/report/${data.id}`
        );
      }
    });

  const { exportToPdf } = useExportToPdf({
    id,
    published,
    publicKey
  });

  const { createContentItem, isContentItemCreating } = useCreateContentItems({
    source: 'board-actions-menu',
    onCreated: useCallback((data: ContentItem) => {
      navigate.push(`/${isFolderContentItem(data) ? 'board' : 'report'}/${data.id}`);
    }, [])
  });

  // const { setBoardParents, isBoardParents, boardParents, hiddenKeys } = useBoardParentsDropMenu({
  //   defaultHiddenKeys,
  //   moveTo: true,
  //   id,
  //   setDropOpened
  // });

  const items = useMemo(() => {
    return [
      {
        items: [
          // boardParents?.items?.length > 0 && {
          //   id: ContentItemDropMenuItems.MOVE_TO,
          //   'data-testid': 'move-content-item',
          //   icon: InboxArrowDownIcon,
          //   label: 'Move to...',
          //   onClick: () => {
          //     setBoardParents(true);
          //   }
          // },
          {
            id: ContentItemDropMenuItems.RENAME,
            'data-testid': 'rename-content-item',
            icon: PencilSquareIcon,
            label: 'Rename',
            onClick: () => {
              setActionAndContentItem({ action: 'rename', id, name, isFolder });
              setDropOpened?.(false);
            }
          },
          {
            id: ContentItemDropMenuItems.DUPLICATE,
            'data-testid': 'duplicate-content-item',
            icon: DocumentDuplicateIcon,
            label: 'Duplicate',
            onClick: () => {
              setActionAndContentItem(undefined);
              duplicateContentItemMutate(id);
              setDropOpened?.(false);
            }
          },
          {
            id: ContentItemDropMenuItems.DELETE,
            'data-testid': 'delete-content-item',
            icon: TrashIcon,
            label: 'Delete',
            onClick: () => {
              setActionAndContentItem({
                action: 'delete',
                id,
                name,
                isFolder
              });
              setDropOpened?.(false);
            }
          },
          !isFolder && {
            id: ContentItemDropMenuItems.EXPORT_TO_PDF,
            'data-testid': 'export-to-pdf',
            icon: ArrowUpOnSquareIcon,
            label: 'Export to PDF',
            onClick: () => {
              exportToPdf();
            }
          }
        ].filter(Boolean)
      }
    ].filter(Boolean);
  }, [
    duplicateContentItemMutate,
    exportToPdf,
    id,
    isFolder,
    name,
    setActionAndContentItem,
    setDropOpened
  ]) as IMenuItemsGroup[];

  const folderActionItems = useMemo(() => {
    return [
      {
        items: [
          {
            id: ContentItemDropMenuItems.CREATE_REPORT,
            'data-testid': 'create-report-in-board',
            icon: ChartBarIcon,
            label: 'Create report',
            onClick: () => {
              openFolder(id, true);
              setDropOpened?.(false);
              createContentItem({ isFolder: false, parentId: id });
            }
          },
          {
            id: ContentItemDropMenuItems.CREATE_BOARD,
            'data-testid': 'create-subboard-in-board',
            icon: ViewColumnsIcon,
            label: 'Create board',
            onClick: () => {
              openFolder(id, true);
              createContentItem({ isFolder: true, parentId: id });
              setDropOpened?.(false);
            }
          }
        ]
      }
    ].filter(Boolean);
  }, [createContentItem, id, openFolder, setDropOpened]) as IMenuItemsGroup[];

  return {
    items,
    folderActionItems,
    isDuplicating,
    isContentItemCreating,
    isBoardParents: false,
    setBoardParents: () => {
      console.log('setBoardParents');
    },
    hiddenKeys: []
  };
};
