import React from 'react';
import { Key } from 'react-aria-components';
import { MenuSeparatorPlaceholder } from '#/packages/ui/src/components/Menu/MenuSeparator';

export type MenuKey = Key;
export interface IMenuItem {
  id?: MenuKey;
  label?: React.ReactNode;
  icon?: React.ReactNode | React.FC<{ className?: string }>;
  tooltip?: React.ReactNode;
  current?: boolean;
  disabled?: boolean;
  static?: boolean;
  onClick?: (e: React.SyntheticEvent) => void;
  to?: string;
}

export type MenuItems = (IMenuItem | typeof MenuSeparatorPlaceholder)[];

export type IMenuItemsGroup =
  | typeof MenuSeparatorPlaceholder
  | {
      items: MenuItems;
      hidden?: boolean;
      header?: React.ReactNode;
    };

export type MenuSelectionMode = 'single' | 'multiple';
