import React from 'react';
import {
  MenuItem as BaseMenuItem,
  MenuItemProps as BaseMenuItemProps
} from 'react-aria-components';
import { CheckIcon } from '@heroicons/react/20/solid';
import { InformationCircleIcon } from '@heroicons/react/24/outline';
import { classNames } from '../../utils/classNames';
import { Button, ButtonProps } from '../Button';
import { Tooltip } from '../Tooltip';
import { IMenuItem, MenuSelectionMode } from './types';

export interface MenuItemProps {
  item: IMenuItem;
  hidden?: boolean;
  selectionMode?: MenuSelectionMode;
  withCheckMark?: boolean;
  className?: string;
}

export const MenuItem: React.FC<MenuItemProps> = (props) => {
  const { item, hidden, selectionMode, withCheckMark = true, className } = props;

  return (
    <MenuItemContainer
      item={item}
      hidden={hidden}
      selectionMode={selectionMode}
      className={className}
    >
      {({ isSelected, isDisabled }) => (
        <MenuItemButton
          selected={isSelected}
          disabled={isDisabled || item.disabled}
          selectionMode={selectionMode}
          icon={
            !selectionMode || !withCheckMark ? null : isSelected ? (
              <CheckIcon className='h-4 w-4 text-gray-400' />
            ) : (
              <div className='h-4 w-4 inline-block'></div>
            )
          }
        >
          <MenuItemLabel item={item} />
        </MenuItemButton>
      )}
    </MenuItemContainer>
  );
};

export const MenuButtonItem: React.FC<MenuItemProps> = (props) => {
  const { item, hidden, selectionMode, className } = props;

  return (
    <MenuItemContainer
      item={item}
      hidden={hidden}
      selectionMode={selectionMode}
      className={className}
    >
      {({ isSelected, isDisabled }) => (
        <MenuItemButton
          selected={isSelected || item.current}
          disabled={isDisabled || item.disabled}
          icon={item.icon}
          iconProps={{ className: 'text-gray-500' }}
          className={'font-medium'}
          onClick={item.onClick}
        >
          <MenuItemLabel item={item} />
        </MenuItemButton>
      )}
    </MenuItemContainer>
  );
};

export const MenuItemButton: React.FC<
  ButtonProps & {
    selected?: boolean;
    disabled?: boolean;
    selectionMode?: MenuSelectionMode;
  }
> = (props) => {
  const { selected, disabled, selectionMode, className, ...rest } = props;

  return (
    <Button
      color={'neutral'}
      weight={'ghost'}
      size={'md'}
      wFull
      isStatic={selected && selectionMode !== 'multiple'}
      isDisabled={disabled}
      className={classNames(
        'relative flex items-center hover:bg-transparent hover:border-transparent outline-none text-sm px-2',
        { 'hover:bg-black/5': !selected || selectionMode === 'multiple' },
        selected ? 'font-medium' : 'font-normal',
        disabled && 'text-gray-300',
        className
      )}
      {...rest}
    />
  );
};

export const MenuItemContainer: React.FC<MenuItemProps & BaseMenuItemProps> = (props) => {
  const { item, hidden, selectionMode, className, ...rest } = props;

  return (
    <BaseMenuItem
      id={item.id}
      className={({ isDisabled, isSelected }) =>
        classNames(
          'outline-none',
          { hidden: hidden },
          (isSelected && selectionMode === 'single') || isDisabled
            ? 'cursor-default'
            : 'cursor-pointer',
          className
        )
      }
      {...rest}
    />
  );
};

export const MenuItemLabel: React.FC<MenuItemProps> = (props) => {
  const { item } = props;

  return (
    <div className={'flex grow justify-between items-center'}>
      {item.label}
      {item.tooltip ? (
        <>
          <InformationCircleIcon
            data-tooltip-id={`menu-item-tooltip-${item.id}`}
            className={'w-4 h-4 ml-6 text-gray-400 hover:text-gray-900'}
          />
          <Tooltip id={`menu-item-tooltip-${item.id}`} place={'right'} positionStrategy={'fixed'}>
            {item.tooltip}
          </Tooltip>
        </>
      ) : null}
    </div>
  );
};
