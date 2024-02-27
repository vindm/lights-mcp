import React from 'react';
import type { Key } from 'react-aria-components';
import type { ButtonProps } from '../Button';
import { MenuSeparatorPlaceholder } from './MenuSeparator';

export type MenuKey = Key;
export interface IMenuItem {
  id?: MenuKey;
  group?: string;
  label?: React.ReactNode;
  icon?: React.ReactNode | React.FC<{ className?: string }>;
  tooltip?: React.ReactNode;
  current?: boolean;
  disabled?: boolean;
  buttonProps?: Partial<ButtonProps>;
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
