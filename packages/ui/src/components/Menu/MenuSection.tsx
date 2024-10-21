import { ChevronDownIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { Header, Section } from 'react-aria-components';
import { MenuButtonItem, MenuItem } from './MenuItem';
import { MenuSeparator, MenuSeparatorPlaceholder } from './MenuSeparator';
import { MenuItems, MenuKey, MenuSelectionMode } from './types';
import { classNames } from '../../utils/classNames';

export interface MenuSectionProps {
  size?: 'sm' | 'md' | 'lg';
  index: number;
  items: MenuItems;
  hidden?: boolean;
  hiddenKeys?: MenuKey[] | Set<MenuKey>;
  header?: React.ReactNode;
  collapsible?: boolean;
  multiple?: boolean;
  expanded?: boolean;
  setExpanded: (ind: number) => void;
  selectionMode?: MenuSelectionMode;
  withCheckMark?: boolean;
  MenuSectionHeaderComponent?: React.FC<MenuSectionHeaderProps>;
  className?: string;
}

export type MenuSectionHeaderProps = {
  group: React.ReactNode | string;
  headers?: Record<string, React.ReactNode>;
  actions?: React.ReactNode;
  expanded?: boolean;
  onExpanded?: (expanded: boolean) => void;
  itemsCount?: number;
  className?: string;
};

export const MenuSectionHeader: React.FC<MenuSectionHeaderProps> = (props) => {
  const { group, headers, itemsCount, actions, expanded, onExpanded, className } = props;

  const finalHeader =
    headers && typeof group === 'string' ? (
      headers[group]
    ) : (
      <div className={'flex items-center gap-x-2'}>
        {group}
        {expanded ? null : (
          <span className={'text-gray-400 text-[10px] font-normal'}>{itemsCount}</span>
        )}
      </div>
    );

  return finalHeader ? (
    <Header
      className={classNames(
        'group font-medium py-1 px-2 text-xs text-gray-500 border border-none tracking-wide sticky top-0 z-10 bg-gradient-to-t from-transparent via-white to-white via-[10%]',
        onExpanded || actions ? 'flex gap-2 justify-between' : '',
        onExpanded ? 'hover:text-gray-700 cursor-pointer' : '',
        expanded ? 'pb-1' : onExpanded ? 'pb-1' : '',
        className,
        'leading-6'
      )}
      onClick={
        onExpanded
          ? () => {
              onExpanded(!expanded);
            }
          : undefined
      }
    >
      {finalHeader}
      <div className={'flex items-center gap-x-3'}>
        {onExpanded ? (
          <ChevronDownIcon
            className={classNames(
              'transition-all ease-in text-gray-400 group-hover:text-gray-500 w-4 h-4',
              expanded ? 'text-gray-400 -rotate-180' : ''
            )}
          />
        ) : null}
        {actions}
      </div>
    </Header>
  ) : null;
};

export const MenuSection: React.FC<MenuSectionProps> = (props) => {
  const {
    index,
    header,
    items,
    hiddenKeys = [],
    selectionMode,
    withCheckMark = false,
    size,
    className,
    multiple = false,
    collapsible,
    expanded,
    setExpanded,
    MenuSectionHeaderComponent = MenuSectionHeader
  } = props;

  const isHidden = items.every(
    (item) =>
      item !== MenuSeparatorPlaceholder && Array.from(hiddenKeys).includes(item.id as MenuKey)
  );

  return (
    <Section
      className={classNames(
        'flex flex-col',
        isHidden ? 'hidden' : 'mx-2 space-y-px',
        expanded ? 'pb-2' : '',
        className
      )}
    >
      {header ? (
        <MenuSectionHeaderComponent
          group={header}
          // itemsCount={items.filter((item) => item !== MenuSeparatorPlaceholder).length}
          expanded={expanded}
          onExpanded={collapsible ? () => setExpanded(index) : undefined}
        />
      ) : null}
      {items.map((item, i) =>
        item === MenuSeparatorPlaceholder ? (
          <MenuSeparator key={i} />
        ) : item.onClick || item.to ? (
          <MenuButtonItem
            size={size}
            key={item.id}
            item={item}
            hidden={
              (collapsible && !expanded) || Array.from(hiddenKeys).includes(item.id as MenuKey)
            }
          />
        ) : (
          <MenuItem
            key={item.id}
            item={item}
            size={size}
            hidden={
              (collapsible && !expanded) || Array.from(hiddenKeys).includes(item.id as MenuKey)
            }
            selectionMode={selectionMode}
            withCheckMark={withCheckMark || multiple}
          />
        )
      )}
    </Section>
  );
};
