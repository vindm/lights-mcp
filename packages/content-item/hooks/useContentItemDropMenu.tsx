import {
  ChartBarIcon,
  DocumentDuplicateIcon,
  InboxArrowDownIcon,
  PencilSquareIcon,
  TrashIcon,
  ViewColumnsIcon
} from '@heroicons/react/24/outline';
import { useFlag } from '@unleash/nextjs';
import { useRouter } from 'next/navigation';
import { Dispatch, SetStateAction, useMemo } from 'react';
import { useDuplicateContentItemMutation } from '#/packages/content-item/queries/useDuplicateContentItemMutation';
import { isFolderContentItem } from '#/packages/content-item/utils/type';
import { IMenuItemsGroup } from '#/packages/ui';
import { useOpenFolder } from '#/src/components/ReportMenu/hooks/useOpenFolder';
import { useReportsMenuContext } from '#/src/components/ReportMenu/ReportMenuProvider';
import { useBoardParentsDropMenu } from './useBoardParentsDropMenu';
import { useCreateContentItems } from './useCreateContentItems';

export enum ContentItemDropMenuItems {
  CREATE_REPORT = 'create-report',
  CREATE_BOARD = 'create-board',
  DUPLICATE = 'duplicate',
  DELETE = 'delete',
  MOVE_TO = 'move-to',
  RENAME = 'rename'
}

export const useContentItemDropMenu = ({
  isFolder,
  id,
  name,
  setDropOpened
}: {
  isFolder: boolean;
  id: string;
  name: string;
  setDropOpened?: Dispatch<SetStateAction<boolean>>;
}) => {
  const isAdmin = useFlag('superads.is-admin');
  const navigate = useRouter();
  const { openFolder } = useOpenFolder();
  const { setActionAndContentItem } = useReportsMenuContext();
  const { mutate: duplicateContentItemMutate, isPending: isDuplicating } =
    useDuplicateContentItemMutation({
      onCreated: (data) => {
        return navigate.push(
          isFolderContentItem(data) ? `/board/${data.id}` : `/report/${data.id}`
        );
      }
    });

  const { createContentItem, isContentItemCreating } = useCreateContentItems({
    onCreated: (data) => {
      navigate.push(`/${isFolderContentItem(data) ? 'board' : 'report'}/${data.id}`);
    }
  });

  const { setBoardParents, isBoardParents, boardParents, hiddenKeys } = useBoardParentsDropMenu({
    defaultHiddenKeys: Object.values(ContentItemDropMenuItems),
    moveTo: true,
    id,
    setDropOpened
  });

  const items = useMemo(() => {
    return [
      {
        items: [
          isAdmin &&
            boardParents?.items?.length > 0 && {
              id: ContentItemDropMenuItems.MOVE_TO,
              'data-testid': 'move-content-item',
              icon: InboxArrowDownIcon,
              label: 'Move to...',
              onClick: () => {
                setBoardParents(true);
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
      },
      boardParents
    ].filter(Boolean);
  }, [
    boardParents,
    duplicateContentItemMutate,
    id,
    isAdmin,
    isFolder,
    name,
    setActionAndContentItem,
    setBoardParents,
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
              createContentItem({ isFolder: false, parentId: id });
              setDropOpened?.(false);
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
  }, [createContentItem, id, setDropOpened]) as IMenuItemsGroup[];

  return {
    items,
    folderActionItems,
    isDuplicating,
    isContentItemCreating,
    isBoardParents,
    setBoardParents,
    hiddenKeys
  };
};
