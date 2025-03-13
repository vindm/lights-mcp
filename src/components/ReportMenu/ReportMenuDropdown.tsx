'use client';
import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import {
  DocumentDuplicateIcon,
  InboxArrowDownIcon,
  PencilSquareIcon,
  TrashIcon
} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import { useRouter } from 'next/navigation';
import { Dispatch, SetStateAction } from 'react';
import { isFolderContentItem } from '#/packages/content-item';
import { useContentItemsActionsContext } from '#/packages/content-item/components/ContentItemActionsProvider';
import { ContentItemDropMenuItems } from '#/packages/content-item/hooks/useContentItemDropMenu';
import { useDuplicateContentItemMutation } from '#/packages/content-item/queries/useDuplicateContentItemMutation';
import { Dropdown, DropdownMenu } from '#/packages/ui';

export const ReportMenuDropdown: React.FC<{
  isFolder: boolean;
  id: string;
  name: string;
  dropOpened: boolean;
  setDropOpened: Dispatch<SetStateAction<boolean>>;
}> = ({ isFolder, id, name, dropOpened, setDropOpened }) => {
  const navigate = useRouter();
  const { setActionAndContentItem } = useContentItemsActionsContext();
  const { mutate: duplicateContentItemMutate, isPending: isDuplicating } =
    useDuplicateContentItemMutation({
      onCreated: (data) => {
        return navigate.push(
          isFolderContentItem(data) ? `/board/${data.id}` : `/report/${data.id}`
        );
      }
    });

  const dropdownItemGroups = [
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
  ];

  return (
    <Dropdown
      size={'sm'}
      type={'menu'}
      color={'neutral'}
      weight={'ghost'}
      open={dropOpened}
      onOpenChange={(open) => {
        setDropOpened(open);
      }}
      isLoading={isDuplicating}
      buttonProps={{
        flex: true,
        noBorder: true,
        'data-testid': 'board-action-button',
        className: classNames(
          'flex items-center p-0.5 text-gray-500',
          'sm:opacity-0  sm:group-hover:opacity-100  sm:hover:bg-black/10 text-black',
          dropOpened ? 'sm:opacity-100' : ''
        )
      }}
      controlled
      icon={EllipsisHorizontalIcon}
    >
      <DropdownMenu
        selectedKeys={[]}
        groups={dropdownItemGroups}
        onAction={() => {
          setDropOpened(false);
        }}
      />
    </Dropdown>
  );
};
