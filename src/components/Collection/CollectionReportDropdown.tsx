'use client';
import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { useContentItemDropMenu } from '#/packages/content-items/hooks/useContentItemDropMenu';
import { ContentItem } from '#/packages/content-items/types/ContentItem';
import { isFolderContentItem } from '#/packages/content-items/utils/type';
import { Dropdown, DropdownMenu, classNames } from '#/packages/ui';

export const CollectionReportDropdown = (props) => {
  const { data, open, onOpenChange, className } = props;

  const { items: dropdownItemGroups, isDuplicating } = useContentItemDropMenu({
    isFolder: isFolderContentItem(data as ContentItem),
    id: data?.id,
    name: data?.name
  });

  return (
    <Dropdown
      size={'xs'}
      type={'menu'}
      color={'neutral'}
      weight={'ghost'}
      onOpenChange={onOpenChange}
      isLoading={isDuplicating}
      buttonProps={{
        flex: true,
        noBorder: true,
        className: classNames(
          'flex items-center text-gray-500 mr-0.5',
          open ? 'sm:opacity-100' : '',
          className
        )
      }}
      icon={EllipsisHorizontalIcon}
    >
      <DropdownMenu groups={dropdownItemGroups} />
    </Dropdown>
  );
};
