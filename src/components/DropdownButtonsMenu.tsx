'use client';
import React from 'react';
import { Separator } from 'react-aria-components';
import classNames from 'classnames';
import { Dropdown, DropdownProps, DropdownMenuSeparator } from './Dropdown';

export type DropdownButtonsMenuProps = Omit<DropdownProps, 'children'> & {
  items: (
    | {
        key?: string;
        current?: boolean;
        label?: string;
        icon?: React.ReactNode | React.FC<{ className?: string }>;
        onClick?: () => void;
      }
    | typeof DropdownMenuSeparator
  )[];
};

export default function DropdownButtonsMenu(props: DropdownButtonsMenuProps) {
  const { items, className, ...rest } = props;

  return (
    <Dropdown {...rest}>
      {/*<Menu onAction={(item) => console.log(item)}>*/}
      {items.map((item) =>
        item === DropdownMenuSeparator ? (
          <Separator className='bg-gray-300 h-[1px] mx-2 my-1' />
        ) : (
          <button
            onClick={item.onClick}
            className={classNames(
              'text-black',
              item.current ? 'bg-black/10' : 'hover:bg-black/5',
              'w-full block px-2 py-2 text-sm flex gap-3 rounded'
            )}
          >
            {typeof item.icon === 'function' ? <item.icon className='h-4 w-4' /> : item.icon}
            {item.label}
          </button>
        )
      )}
    </Dropdown>
  );
}
