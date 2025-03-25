import {
  ArrowUpOnSquareIcon,
  ArrowUturnLeftIcon,
  ChartBarIcon,
  DocumentDuplicateIcon,
  InboxArrowDownIcon,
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
import CsvExtensionIcon from '#/packages/ui/src/icons/CsvExtensionIcon';
import PdfExtensionIcon from '#/packages/ui/src/icons/PdfExtensionIcon';
import XlsxExtensionIcon from '#/packages/ui/src/icons/XlsxExtensionIcon';
import { useOpenFolder } from '#/src/components/ReportMenu/hooks/useOpenFolder';
import { useCreateContentItems } from './useCreateContentItems';
import { ContentItem } from '../types';
import { useExportToFile } from './useExportToFile';

export enum ContentItemDropMenuItems {
  CREATE_REPORT = 'create-report',
  CREATE_BOARD = 'create-board',
  DUPLICATE = 'duplicate',
  DELETE = 'delete',
  MOVE_TO = 'move-to',
  RENAME = 'rename',
  EXPORT_TO_PDF = 'export-to-pdf',
  EXPORT_TO_CSV = 'export-to-csv',
  EXPORT_TO_XLSX = 'export-to-xlsx',
  EXPORT_SUBMENU = 'export-submenu',
  UNDO = 'undo'
}

export const useContentItemDropMenu = ({
  isFolder,
  id,
  published,
  publicKey,
  name,
  setDropOpened,
  undo,
  undoAvailable
}: {
  isFolder: boolean;
  id: string;
  name: string;
  setDropOpened?: Dispatch<SetStateAction<boolean>>;
  published?: boolean;
  publicKey?: string;
  undo: () => void;
  undoAvailable: boolean;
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

  const { exportToPdf, exportToCsv, exportToExcel } = useExportToFile({
    id,
    published,
    publicKey
  });

  const { createContentItem, isContentItemCreating } = useCreateContentItems({
    source: 'board-actions-menu',
    onCreated: useCallback((data: ContentItem) => {
      navigate.push(`/${isFolderContentItem(data) ? 'board' : 'report'}/${data.id}`);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  });

  const items = useMemo(() => {
    return [
      {
        items: [
          {
            id: ContentItemDropMenuItems.MOVE_TO,
            'data-testid': 'move-content-item',
            icon: InboxArrowDownIcon,
            label: 'Move to...',
            onClick: () => {
              setActionAndContentItem({ action: 'move', id, name, isFolder });
              setDropOpened?.(false);
            }
          },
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
          !isFolder && {
            submenu: [
              {
                id: ContentItemDropMenuItems.EXPORT_TO_PDF,
                'data-testid': 'export-to-pdf',
                icon: PdfExtensionIcon,
                label: 'PDF',
                onClick: () => {
                  exportToPdf();
                }
              },
              {
                id: ContentItemDropMenuItems.EXPORT_TO_CSV,
                'data-testid': 'export-to-csv',
                icon: CsvExtensionIcon,
                label: 'CSV',
                tip: 'Export results are limited to 10,000 rows',
                tipProps: { positionStrategy: 'fixed', place: 'left' },
                onClick: () => {
                  exportToCsv();
                }
              },
              {
                id: ContentItemDropMenuItems.EXPORT_TO_XLSX,
                'data-testid': 'export-to-xlsx',
                icon: XlsxExtensionIcon,
                label: 'Excel',
                tip: 'Export results are limited to 10,000 rows',
                tipProps: { positionStrategy: 'fixed', place: 'left' },
                onClick: () => {
                  exportToExcel();
                }
              }
            ],
            id: ContentItemDropMenuItems.EXPORT_SUBMENU,
            'data-testid': 'export-submenu',
            icon: ArrowUpOnSquareIcon,
            label: 'Export'
          },
          !isFolder &&
            undo && {
              id: ContentItemDropMenuItems.UNDO,
              'data-testid': 'undo',
              icon: ArrowUturnLeftIcon,
              label: (
                <div className='flex justify-between w-full items-center'>
                  <span>Undo</span>
                  <div className='flex items-center gap-x-1'>
                    <span className='text-xs text-gray-400 hidden sm:inline'>
                      {/Mac/i.test(navigator.userAgent) ? '⌘Z' : 'Ctrl+Z'}
                    </span>
                  </div>
                </div>
              ),
              onClick: () => {
                undo();
              },
              disabled: !undoAvailable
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
          }
        ].filter(Boolean)
      }
    ].filter(Boolean);
  }, [
    duplicateContentItemMutate,
    exportToCsv,
    exportToExcel,
    exportToPdf,
    id,
    isFolder,
    name,
    setActionAndContentItem,
    setDropOpened,
    undo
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
