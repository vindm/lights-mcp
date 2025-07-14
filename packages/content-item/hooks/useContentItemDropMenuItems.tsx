import {
  ArrowUpOnSquareIcon,
  ArrowUturnLeftIcon,
  DocumentDuplicateIcon,
  InboxArrowDownIcon,
  PencilSquareIcon,
  TrashIcon
} from '@heroicons/react/24/outline';
import { Dispatch, SetStateAction, useMemo } from 'react';
import { ContentItemDropMenuItems } from '#/packages/content-item/hooks/useContentItemDropMenu';
import { IMenuItem, IMenuItemsGroup } from '#/packages/ui';
import CsvExtensionIcon from '#/packages/ui/src/icons/CsvExtensionIcon';
import PdfExtensionIcon from '#/packages/ui/src/icons/PdfExtensionIcon';
import XlsxExtensionIcon from '#/packages/ui/src/icons/XlsxExtensionIcon';
import { ContentItemType } from '../types';

export const useContentItemDropMenuItems = ({
  isFolder,
  type,
  id,
  name,
  setDropOpened,
  undo,
  undoAvailable,

  duplicateContentItemMutate,
  exportToCsv,
  exportToExcel,
  exportToPdf,
  setActionAndContentItem
}: {
  isFolder: boolean;
  type: ContentItemType;
  id: string;
  name: string;
  setDropOpened?: Dispatch<SetStateAction<boolean>>;
  undo: () => void;
  undoAvailable: boolean;

  setActionAndContentItem;
  duplicateContentItemMutate;
  exportToCsv;
  exportToExcel;
  exportToPdf;
}) => {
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
              setActionAndContentItem({ action: 'move', id, name, isFolder, type });
              setDropOpened?.(false);
            }
          },
          {
            id: ContentItemDropMenuItems.RENAME,
            'data-testid': 'rename-content-item',
            icon: PencilSquareIcon,
            label: 'Rename',
            onClick: () => {
              setActionAndContentItem({ action: 'rename', id, name, isFolder, type });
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
          !isFolder &&
            (exportToPdf || exportToCsv || exportToExcel) && {
              submenu: [
                exportToPdf && {
                  id: ContentItemDropMenuItems.EXPORT_TO_PDF,
                  'data-testid': 'export-to-pdf',
                  icon: PdfExtensionIcon,
                  label: 'PDF',
                  onClick: () => {
                    exportToPdf();
                  }
                },
                exportToCsv && {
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
                exportToExcel && {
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
              ].filter(Boolean) as IMenuItem[],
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
                isFolder,
                type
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
    type,
    undo,
    undoAvailable
  ]) as IMenuItemsGroup[];

  return items;
};
