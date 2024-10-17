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
import { useMemo } from 'react';
import { useDuplicateContentItemMutation } from '#/packages/content-item/queries/useDuplicateContentItemMutation';
import { isFolderContentItem } from '#/packages/content-item/utils/type';
import { IMenuItemsGroup } from '#/packages/ui';
import { useReportsMenuContext } from '#/src/components/ReportMenu/ReportMenuProvider';
import { useCreateContentItems } from './useCreateContentItems';

export const useContentItemDropMenu = ({
  isFolder,
  id,
  name
}: {
  isFolder: boolean;
  id: string;
  name: string;
}) => {
  const isAdmin = useFlag('superads.is-admin');
  const navigate = useRouter();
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

  const items = useMemo(() => {
    return [
      isFolder && {
        items: [
          {
            id: 'create-report',
            'data-testid': 'create-report-in-board',
            icon: ChartBarIcon,
            label: 'Create report',
            onClick: () => {
              createContentItem({ isFolder: false, parentId: id });
            }
          },
          {
            id: 'create-board',
            'data-testid': 'create-subboard-in-board',
            icon: ViewColumnsIcon,
            label: 'Create board',
            onClick: () => {
              createContentItem({ isFolder: true, parentId: id });
            }
          }
        ]
      },
      {
        items: [
          isAdmin && {
            id: 'move',
            'data-testid': 'move-content-item',
            icon: InboxArrowDownIcon,
            label: 'Move to...',
            onClick: () => {
              setActionAndContentItem({ action: 'move', id, name, isFolder });
            }
          },
          {
            id: 'rename',
            'data-testid': 'rename-content-item',
            icon: PencilSquareIcon,
            label: 'Rename',
            onClick: () => {
              setActionAndContentItem({ action: 'rename', id, name, isFolder });
            }
          },
          {
            id: 'duplicate',
            'data-testid': 'duplicate-content-item',
            icon: DocumentDuplicateIcon,
            label: 'Duplicate',
            onClick: () => {
              setActionAndContentItem(undefined);
              duplicateContentItemMutate(id);
            }
          },
          {
            id: 'delete',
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
            }
          }
        ].filter(Boolean)
      }
    ].filter(Boolean);
  }, [
    createContentItem,
    duplicateContentItemMutate,
    id,
    isAdmin,
    isFolder,
    name,
    setActionAndContentItem
  ]) as IMenuItemsGroup[];

  return {
    items,
    isDuplicating,
    isContentItemCreating
  };
};
