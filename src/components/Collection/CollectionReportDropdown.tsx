'use client';

import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import React, { useRef, useState } from 'react';
import {
  ContentItemDropMenuItems,
  useContentItemDropMenu
} from '#/packages/content-item/hooks/useContentItemDropMenu';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { isFolderContentItem } from '#/packages/content-item/utils/type';
import { Dropdown, DropdownMenu, classNames } from '#/packages/ui';

export const CollectionReportDropdown: React.FC<{ data?: ContentItem }> = ({ data }) => {
  const [dropOpened, setDropOpened] = useState(false);
  const currentKey = useRef<string>('');

  const {
    items: dropdownItemGroups,
    isDuplicating,
    isContentItemCreating,
    hiddenKeys,
    isBoardParents,
    setBoardParents
  } = useContentItemDropMenu({
    isFolder: isFolderContentItem(data as ContentItem),
    id: data?.id || '',
    name: data?.name || '',
    setDropOpened
  });

  return (
    <Dropdown
      size={'xs'}
      type={'menu'}
      color={'neutral'}
      weight={'ghost'}
      open={dropOpened}
      isLoading={isDuplicating || isContentItemCreating}
      onOpenChange={(open) => {
        if (open && isBoardParents) {
          setBoardParents(false);
        }

        if (currentKey.current === ContentItemDropMenuItems.MOVE_TO) {
          setDropOpened(true);
          currentKey.current = '';
        } else {
          setDropOpened(open);
        }
      }}
      controlled
      buttonProps={{
        flex: true,
        noBorder: true,
        className: classNames(
          'flex items-center text-black mr-0.5',
          dropOpened ? 'opacity-100' : 'opacity-0 group-hover/report:opacity-75 hover:!opacity-100'
        )
      }}
      icon={EllipsisHorizontalIcon}
    >
      <DropdownMenu
        selectedKeys={[]}
        hiddenKeys={hiddenKeys}
        groups={dropdownItemGroups}
        onAction={(key) => {
          currentKey.current = key.toString();

          if (key.toString() !== ContentItemDropMenuItems.MOVE_TO) {
            setDropOpened(false);
          }
        }}
      />
    </Dropdown>
  );
};
