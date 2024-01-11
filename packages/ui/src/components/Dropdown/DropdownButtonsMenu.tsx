'use client';
import React from 'react';
import { Menu, MenuItem, Separator } from 'react-aria-components';
import { classNames } from '../../utils/classNames';
import { Button } from '../Button';
import { Dropdown, DropdownMenuSeparatorPlaceholder, DropdownProps } from '.';

interface DropdownMenuItem {
  key?: string;
  current?: boolean;
  label?: string;
  disabled?: boolean;
  icon?: React.ReactNode | React.FC<{ className?: string }>;
  onClick?: () => void;
}

export type DropdownItem = DropdownMenuItem | typeof DropdownMenuSeparatorPlaceholder;

export type DropdownButtonsMenuProps = Omit<DropdownProps, 'children'> & {
  items: DropdownItem[];
};

export function DropdownButtonsMenu(props: DropdownButtonsMenuProps) {
  const { items, ...rest } = props;

  return (
    <Dropdown {...rest}>
      <div className={'p-1'}>
        <Menu className={'outline-0'}>
          {items.map((item, index) => {
            return item === DropdownMenuSeparatorPlaceholder ? (
              <Separator key={index} className='bg-gray-300 h-px mx-2 my-1' />
            ) : (
              <MenuItem className={'outline-none'}>
                <Button
                  key={item.key || index}
                  color={'neutral'}
                  weight={'ghost'}
                  size={'md'}
                  isActive={item.current}
                  isDisabled={item.disabled}
                  wFull
                  className={classNames(
                    'flex items-center hover:bg-black/5 hover:border-transparent',
                    item.disabled && 'text-gray-300'
                  )}
                  onClick={item.onClick}
                  icon={item.icon}
                  iconProps={{ className: 'text-gray-500' }}
                >
                  {item.label}
                </Button>
              </MenuItem>
            );
          })}
        </Menu>
      </div>
    </Dropdown>
  );
}

export default DropdownButtonsMenu;
