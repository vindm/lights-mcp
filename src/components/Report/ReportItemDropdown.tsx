import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { Dropdown, DropdownMenu, DropdownProps, classNames } from '#/packages/ui';

export const ReportItemDropdown: React.FC<
  Omit<DropdownProps, 'children'> & {
    items: any[];
  }
> = ({ items, ...rest }) => {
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
        'flex items-center justify-center h-6 w-6 m-2 p-0 opacity-0 group-hover:opacity-100',
        rest.open && 'opacity-100',
        rest.buttonClassName
      )}
    >
      <DropdownMenu selectedKeys={[]} items={items} selectionMode='single' />
    </Dropdown>
  );
};
