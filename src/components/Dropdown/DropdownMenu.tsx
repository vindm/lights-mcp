import React from 'react';
import classNames from 'classnames';
import { CheckIcon } from '@heroicons/react/20/solid';
import { Menu, MenuItem, Separator } from 'react-aria-components';
import type { Key, Selection } from 'react-aria-components';

export const DropdownMenuSeparator = '-';

export type DropdownMenuKey = Key;

export type DropdownMenuProps = {
  items: (
    | typeof DropdownMenuSeparator
    | (() => React.ReactNode)
    | { id: DropdownMenuKey; label: React.ReactNode }
  )[];
  selectionMode?: 'single' | 'multiple';
  selectedKeys?: DropdownMenuKey[] | Set<DropdownMenuKey>;
  disabledKeys?: DropdownMenuKey[] | Set<DropdownMenuKey>;
  onAction?: (key: DropdownMenuKey) => void;
  onSelectionChange?: (keys: Selection) => void;
};

export const DropdownMenu: React.FC<DropdownMenuProps> = (props) => {
  const { items, selectionMode, selectedKeys, disabledKeys, onAction, onSelectionChange } = props;

  return (
    <Menu
      selectionMode={selectionMode}
      selectedKeys={selectedKeys}
      disabledKeys={disabledKeys}
      onAction={onAction}
      onSelectionChange={onSelectionChange}
    >
      {items.map((item) =>
        item === DropdownMenuSeparator ? (
          <Separator className='bg-gray-300 h-[1px] mx-2 my-1' />
        ) : typeof item === 'function' ? (
          item()
        ) : (
          <MenuItem
            id={item.id}
            className={({ isDisabled, isSelected }) =>
              classNames(
                'group flex items-center rounded box-border outline-none',
                'text-sm pl-2 pr-6 py-1 m-0.5 gap-2',
                { 'opacity-50': isDisabled },
                { 'text-gray-500': isSelected },
                { 'hover:bg-black/5': !isSelected || selectionMode === 'multiple' },
                (isSelected && selectionMode === 'single') || isDisabled
                  ? 'cursor-default'
                  : 'cursor-pointer'
              )
            }
          >
            {({ isSelected }) => (
              <>
                {!selectionMode ? null : isSelected ? (
                  <CheckIcon className='h-5 w-5 text-gray-500' />
                ) : (
                  <div className='h-5 w-5 inline-block'></div>
                )}
                {item.label}
              </>
            )}
          </MenuItem>
        )
      )}
    </Menu>
  );
};
