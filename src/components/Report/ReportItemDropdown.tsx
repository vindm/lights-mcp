import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import React, { memo } from 'react';
import { Dropdown, DropdownMenu, DropdownProps, classNames } from '#/packages/ui';

export const ReportItemDropdown: React.FC<
  Omit<DropdownProps, 'children'> & {
    items: any[];
    hidden?: boolean;
  }
> = memo(({ items, hidden, ...rest }) => {
  if (!items?.length) {
    return null;
  }
  return (
    <Dropdown
      icon={EllipsisHorizontalIcon}
      color={'neutral'}
      weight={'solid'}
      size={'xs'}
      {...rest}
      buttonClassName={classNames(
        'flex items-center justify-center overflow-hidden hover:!opacity-100',
        hidden
          ? 'w-0 h-6 py-1 my-1 opacity-0 group-hover:opacity-75 group-hover:w-6 group-hover:mx-1 group-hover:px-1'
          : 'opacity-0 group-hover:opacity-75 w-6 m-1 p-1',
        rest.open && 'opacity-100 w-6 m-1 p-1',
        rest.buttonClassName
      )}
    >
      <DropdownMenu selectedKeys={[]} items={items} selectionMode='single' />
    </Dropdown>
  );
});
