'use client';
import React from 'react';
import { Separator } from 'react-aria-components';
import classNames from 'classnames';
import Button from './Button';
import { Dropdown, DropdownProps, DropdownMenuSeparatorPlaceholder } from './Dropdown';

export type DropdownButtonsMenuProps = Omit<DropdownProps, 'children'> & {
  items: (
    | {
        key?: string;
        current?: boolean;
        label?: string;
        icon?: React.ReactNode | React.FC<{ className?: string }>;
        onClick?: () => void;
      }
    | typeof DropdownMenuSeparatorPlaceholder
  )[];
};

export default function DropdownButtonsMenu(props: DropdownButtonsMenuProps) {
  const { items, className, ...rest } = props;

  return (
    <Dropdown {...rest}>
      {items.map((item, index) =>
        item === DropdownMenuSeparatorPlaceholder ? (
          <Separator key={index} className='bg-gray-300 h-[1px] mx-2 my-1' />
        ) : (
          <Button
            key={item.key || index}
            color={'neutral'}
            isActive={item.current}
            className={'w-full block px-2 py-2 text-sm flex gap-x-3 rounded'}
            onClick={item.onClick}
          >
            {typeof item.icon === 'function' ? <item.icon className='h-4 w-4' /> : item.icon}
            {item.label}
          </Button>
        )
      )}
    </Dropdown>
  );
}
