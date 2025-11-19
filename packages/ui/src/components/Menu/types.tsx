import React from 'react';
import type { Key, Selection } from 'react-aria-components';
import { MenuProps as BaseMenuProps } from 'react-aria-components';
import type { ButtonProps } from '../Button';
import { UseMenuSearch } from './MenuSearch/useMenuSearch';
import { MenuSectionHeaderProps } from './MenuSectionHeader';
import { MenuSeparatorPlaceholder } from './MenuSeparator';

export interface MenuProps
  extends Pick<MenuSectionProps, 'withCheckMark' | 'MenuSectionHeaderComponent'> {
  size?: 'sm' | 'md' | 'lg';
  items?: MenuItems;
  groups?: IMenuItemsGroup[];
  selectionMode?: MenuSelectionMode | 'group-multiple';
  collapseMode?: 'single' | 'multiple';
  selectedKeys?: MenuKey[] | Set<MenuKey>;
  disabledKeys?: MenuKey[] | Set<MenuKey>;
  hiddenKeys?: MenuKey[] | Set<MenuKey>;
  autoFocus?: boolean;
  className?: string;
  truncate?: number | ((group: IMenuItemsGroup) => number);
  emptyList?: React.ReactNode;
  children?: React.ReactNode;
  onAction?: (key: MenuKey | MenuKey[]) => void;
  onSelectionChange?: (keys: Selection) => void;
  sectionClassName?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dependencies?: BaseMenuProps<any>['dependencies'];
  MenuSectionComponent?: React.FC<MenuSectionProps>;
  'aria-label'?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  sortFn?: UseMenuSearch<any>['sort'];
  onScroll?: (e: React.UIEvent<HTMLDivElement>) => void;
}

export interface MenuSectionProps {
  size?: 'sm' | 'md' | 'lg';
  index: number;
  items: MenuItems;
  hidden?: boolean;
  hiddenKeys?: MenuKey[] | Set<MenuKey>;
  selectedKeys?: Key[];
  header?: React.ReactNode;
  last?: boolean;
  truncate?: number;
  nextWithSeparator?: boolean;
  collapsible?: boolean;
  multiple?: boolean;
  expanded?: boolean;
  scrollable?: boolean;
  setExpanded: (ind: number) => void;
  selectionMode?: MenuSelectionMode;
  withCheckMark?: boolean;
  MenuSectionHeaderComponent?: React.FC<MenuSectionHeaderProps>;
  className?: string;
  sortFn?: UseMenuSearch<IMenuItem | '-'>['sort'];
}

export type MenuKey = Key;

export interface IMenuItem<T extends MenuKey = MenuKey> {
  id: T | null;
  group?: string;
  label?: React.ReactNode;
  description?: React.ReactNode;
  extra?: React.ReactNode;
  searchKey?: string;
  icon?: React.ReactNode | React.FC<{ className?: string }>;
  iconProps?: ButtonProps['iconProps'];
  selectedIcon?: React.ReactNode | React.FC<{ className?: string }>;
  tooltip?: React.ReactNode;
  current?: boolean;
  disabled?: boolean;
  buttonProps?: Partial<ButtonProps>;
  onClick?: (e: React.SyntheticEvent) => void;
  onPress?: (e: React.SyntheticEvent) => void;
  to?: string;
  href?: string;
  meta?: Record<string, any>;
  collapsible?: boolean;
  submenu?: IMenuItem[] | React.ReactNode;
  submenuClassName?: string;
}

export type MenuItems = (IMenuItem | typeof MenuSeparatorPlaceholder)[];
export type MenuItemsGroup = {
  header?: React.ReactNode;
  items: MenuItems;
  separator?: null;
  hidden?: boolean;
  multiple?: boolean;
  expanded?: boolean;
  collapsible?: boolean;
  static?: boolean;
  className?: string;
};
export type IMenuItemsGroup = typeof MenuSeparatorPlaceholder | MenuItemsGroup;

export type MenuSelectionMode = 'single' | 'multiple' | 'group-multiple';
