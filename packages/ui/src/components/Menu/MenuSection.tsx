import React from 'react';
import { Header, Section } from 'react-aria-components';
import { MenuItems, MenuKey, MenuSelectionMode } from './types';
import { MenuButtonItem, MenuItem } from './MenuItem';
import { MenuSeparator, MenuSeparatorPlaceholder } from './MenuSeparator';

export interface MenuSectionProps {
  items: MenuItems;
  hidden?: boolean;
  hiddenKeys?: MenuKey[] | Set<MenuKey>;
  header?: React.ReactNode;
  selectionMode?: MenuSelectionMode;
  withCheckMark?: boolean;
}

export const MenuSection: React.FC<MenuSectionProps> = (props) => {
  const { header, items, hiddenKeys = [], selectionMode, withCheckMark } = props;
  const isHidden = items.every(
    (item) =>
      item !== MenuSeparatorPlaceholder && Array.from(hiddenKeys).includes(item.key || item.id)
  );

  return (
    <Section className={isHidden ? 'hidden' : 'm-2'}>
      {header ? (
        <Header className={'mb-1 mt-2 mx-2 text-xs text-gray-500 border border-transparent'}>
          {header}
        </Header>
      ) : null}
      {items.map((item, i) =>
        item === MenuSeparatorPlaceholder ? (
          <MenuSeparator key={i} />
        ) : item.onClick || item.to ? (
          <MenuButtonItem
            key={item.key || item.id}
            item={item}
            hidden={Array.from(hiddenKeys).includes(item.key || item.id)}
          />
        ) : (
          <MenuItem
            key={item.key || item.id}
            item={item}
            hidden={Array.from(hiddenKeys).includes(item.key || item.id)}
            selectionMode={selectionMode}
            withCheckMark={withCheckMark}
          />
        )
      )}
    </Section>
  );
};
