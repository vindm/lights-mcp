import { ChartBarIcon, PlusCircleIcon, ViewColumnsIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import React, { FC, useCallback, useMemo, useRef, useState } from 'react';
import { ContentItem } from '#/packages/content-item';
import { useBoardParentsDropMenu } from '#/packages/content-item/hooks/useBoardParentsDropMenu';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { useCreateContentItems } from '#/packages/content-item/hooks/useCreateContentItems';
import { isFolderContentItem } from '#/packages/content-item/utils/type';
import { Dropdown, DropdownMenu, IMenuItemsGroup } from '#/packages/ui';
import { DropdownItemGroupsId } from '#/src/components/ReportMenu/ReportMenuHeader';

export const MenuItemCreateNew: FC = () => {
  const navigate = useRouter();
  const { contentItemsRootId } = useContentItems({});
  const [dropOpened, setDropOpened] = useState(false);
  const currentKey = useRef<string>('');
  const { setBoardParents, isBoardParents, boardParents, hiddenKeys } = useBoardParentsDropMenu({
    defaultHiddenKeys: Object.values(DropdownItemGroupsId),
    setDropOpened
  });
  const { createContentItem, isContentItemCreating } = useCreateContentItems({
    source: 'create-new-menu-item',
    onCreated: useCallback(
      (data: ContentItem) => {
        navigate.push(`/${isFolderContentItem(data) ? 'board' : 'report'}/${data.id}`);
        setDropOpened(false);
      },
      [navigate]
    ),
    onReject: useCallback(() => {
      setDropOpened?.(false);
    }, [])
  });

  const dropdownItemGroups = useMemo(
    () => [
      {
        items: [
          {
            id: DropdownItemGroupsId.CREATE_REPORT,
            'data-testid': 'create-report-in-board-global',
            icon: ChartBarIcon,
            label: 'Report',
            onClick: () => {
              setBoardParents(true);
            }
          },
          {
            id: DropdownItemGroupsId.CREATE_BOARD,
            'data-testid': 'create-board-global',
            icon: ViewColumnsIcon,
            label: 'Board',
            onClick: () => {
              createContentItem({ isFolder: true, parentId: contentItemsRootId });
            }
          }
        ]
      },
      boardParents
    ],
    [boardParents, contentItemsRootId, createContentItem, setBoardParents]
  );

  return (
    <Dropdown
      size={'sm'}
      type={'menu'}
      color={'secondary'}
      weight={'ghost'}
      isLoading={isContentItemCreating}
      icon={PlusCircleIcon}
      label={
        <div className={'flex flex-1 justify-between items-center truncate gap-2 pr-2'}>
          <span className={'truncate text-sm text-black'}>Create new</span>
        </div>
      }
      buttonProps={{
        noBorder: true,
        wFull: true,
        // className: 'flex items-center text-primary-800 mr-[6px] p-0.5',
        className: 'text-left flex flex-1 pl-2 group-hover:pr-16 py-1.5 font-normal',
        'data-testid': 'create-new-button'
      }}
      containerClassName='w-full'
      open={dropOpened}
      onOpenChange={(open) => {
        if (open && isBoardParents) {
          setBoardParents(false);
        }

        if (currentKey.current === DropdownItemGroupsId.CREATE_REPORT) {
          setDropOpened(true);
          currentKey.current = '';
        } else {
          setDropOpened(open);
        }
      }}
      controlled
      actions={[]}
      placement='right top'
    >
      <DropdownMenu
        selectedKeys={[]}
        hiddenKeys={hiddenKeys}
        groups={dropdownItemGroups as IMenuItemsGroup[]}
        onAction={(key) => {
          currentKey.current = key.toString();
        }}
      />
    </Dropdown>
  );
};
