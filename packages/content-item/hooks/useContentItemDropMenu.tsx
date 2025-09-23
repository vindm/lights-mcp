import { ChartBarIcon, ViewColumnsIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import { Dispatch, SetStateAction, useCallback, useMemo } from 'react';
import { useContentItemsActionsContext } from '#/packages/content-item/components/ContentItemActionsProvider';
import { useDuplicateContentItemMutation } from '#/packages/content-item/queries/useDuplicateContentItemMutation';
import { isFolderContentItem, isTextContentItem } from '#/packages/content-item/utils/type';
import { IMenuItemsGroup } from '#/packages/ui';
import { useOpenFolder } from '#/src/components/ReportMenu/hooks/useOpenFolder';
import { useCreateContentItems } from './useCreateContentItems';
import { ContentItem } from '../types';
import { useCreateReport } from './useCreateReport';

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
  id,
  setDropOpened,
  hiddenKeys = []
}: {
  id: string;
  setDropOpened?: Dispatch<SetStateAction<boolean>>;
  hiddenKeys?: any[];
}) => {
  const navigate = useRouter();
  const { openFolder } = useOpenFolder();
  const { setActionAndContentItem } = useContentItemsActionsContext();
  const { createReport } = useCreateReport();
  const { mutate: duplicateContentItemMutate, isPending: isDuplicating } =
    useDuplicateContentItemMutation({
      onCreated: (data) => {
        if (isTextContentItem(data)) {
          return;
        }

        return navigate.push(
          isFolderContentItem(data) ? `/board/${data.id}` : `/report/${data.id}`
        );
      }
    });

  const { createContentItem, isContentItemCreating } = useCreateContentItems({
    source: 'board-actions-menu',
    onCreated: useCallback((data: ContentItem) => {
      navigate.push(`/${isFolderContentItem(data) ? 'board' : 'report'}/${data.id}`);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  });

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
              createReport(id);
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
  }, [createContentItem, createReport, id, openFolder, setDropOpened]) as IMenuItemsGroup[];

  return {
    folderActionItems,
    isDuplicating,
    isContentItemCreating,
    duplicateContentItemMutate,
    setActionAndContentItem,
    hiddenKeys: hiddenKeys || []
  };
};
