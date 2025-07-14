'use client';

import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import dynamic from 'next/dynamic';
import React, { useRef, useState } from 'react';
import { isFolderContentItem } from '#/packages/content-item';
import {
  ContentItemDropMenuItems,
  useContentItemDropMenu
} from '#/packages/content-item/hooks/useContentItemDropMenu';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { Dropdown, Spinner, classNames } from '#/packages/ui';

const LazyActionsDropdownMenu = dynamic(
  () => import('#/packages/content-item/components/ActionsDropdownMenu'),
  {
    loading: () => <Spinner size={'small'} />
  }
);

export const CollectionReportDropdown: React.FC<{
  data?: ContentItem;
  initialHiddenKeys?: any[];
}> = ({ data, initialHiddenKeys = [] }) => {
  const [dropOpened, setDropOpened] = useState(false);
  const currentKey = useRef<string>('');

  const {
    isDuplicating,
    isContentItemCreating,
    hiddenKeys,
    duplicateContentItemMutate,
    setActionAndContentItem
  } = useContentItemDropMenu({
    id: data?.id || '',
    setDropOpened,
    hiddenKeys: initialHiddenKeys
  });

  const isFolder = isFolderContentItem(data as ContentItem);
  const id = data?.id || '';
  const name = data?.name || '';
  const type = data?.type || '';

  return (
    <Dropdown
      size={'sm'}
      type={'menu'}
      color={'neutral'}
      weight={'ghost'}
      open={dropOpened}
      isLoading={isDuplicating || isContentItemCreating}
      onOpenChange={(open) => {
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
      <LazyActionsDropdownMenu
        type={type}
        isFolder={isFolder}
        id={id}
        name={name}
        setDropOpened={setDropOpened}
        duplicateContentItemMutate={duplicateContentItemMutate}
        setActionAndContentItem={setActionAndContentItem}
        selectedKeys={[]}
        hiddenKeys={hiddenKeys}
        onAction={(key: string) => {
          currentKey.current = key.toString();

          if (key.toString() !== ContentItemDropMenuItems.MOVE_TO) {
            setDropOpened(false);
          }
        }}
      />
    </Dropdown>
  );
};
