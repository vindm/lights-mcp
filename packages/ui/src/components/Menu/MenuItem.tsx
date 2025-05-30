import React from 'react';
import { MenuItemContainer } from '#/packages/ui/src/components/Menu/MenuItemContainer';
import { IMenuItem, MenuSelectionMode } from './types';
import { classNames } from '../../utils/classNames';

export interface MenuItemProps {
  size?: 'sm' | 'md' | 'lg';
  item: IMenuItem;
  hidden?: boolean;
  selectionMode?: MenuSelectionMode;
  withCheckMark?: boolean;
  className?: string;
}

export const MenuItem: React.FC<MenuItemProps> = (props) => {
  const { item, hidden, selectionMode, size, className, withCheckMark } = props;

  const itemClassName =
    selectionMode === 'multiple' || selectionMode === 'group-multiple'
      ? classNames(
          item.buttonProps?.className,
          'group/checkbox',
          item.tooltip && 'group-hover/menu-item:pr-6 transition-all'
        )
      : item.buttonProps?.className;

  return (
    <MenuItemContainer
      size={size}
      item={item}
      hidden={hidden}
      withCheckMark={withCheckMark || selectionMode === 'multiple'}
      selectionMode={selectionMode}
      className={className}
      itemClassName={itemClassName}
    />
  );
};

export const MenuButtonItem: React.FC<MenuItemProps> = (props) => {
  const { item, hidden, selectionMode, className, size } = props;

  return (
    <MenuItemContainer
      size={size}
      item={item}
      hidden={hidden}
      withCheckMark={false}
      selectionMode={selectionMode}
      className={className}
      itemClassName={classNames('font-medium', item.buttonProps?.className)}
      iconProps={{
        className: 'text-gray-500',
        ...item.iconProps
      }}
    />
  );
};
