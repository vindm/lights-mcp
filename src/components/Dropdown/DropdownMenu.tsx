import React from 'react';
import classNames from '#/src/utils/classNames';
import { CheckIcon } from '@heroicons/react/20/solid';
import { InformationCircleIcon } from '@heroicons/react/24/outline';
import { Header, Menu, MenuItem, Section, Separator } from 'react-aria-components';
import type { Key, Selection } from 'react-aria-components';
import { Tooltip } from '#/src/components/Tooltip';

export const DropdownMenuSeparatorPlaceholder = '-';

export type DropdownMenuKey = Key;
export type DropdownMenuItem = {
  id: DropdownMenuKey;
  label: React.ReactNode;
  tooltip?: React.ReactNode;
};
export type DropdownMenuItems = (DropdownMenuItem | typeof DropdownMenuSeparatorPlaceholder)[];
export type DropdownMenuGroup = {
  items: DropdownMenuItems;
  header?: React.ReactNode;
};

export type DropdownMenuSelectionMode = 'single' | 'multiple';

export type DropdownMenuProps = {
  items?: DropdownMenuItems;
  groups?: DropdownMenuGroup[];
  selectionMode?: DropdownMenuSelectionMode;
  selectedKeys?: DropdownMenuKey[] | Set<DropdownMenuKey>;
  disabledKeys?: DropdownMenuKey[] | Set<DropdownMenuKey>;
  hiddenKeys?: DropdownMenuKey[] | Set<DropdownMenuKey>;
  autoFocus?: boolean;
  onAction?: (key: DropdownMenuKey) => void;
  onSelectionChange?: (keys: Selection) => void;
  children?: React.ReactNode;
};

export const DropdownMenu: React.FC<DropdownMenuProps> = (props) => {
  const {
    items = [],
    groups = [{ items, header: null }],
    selectionMode,
    selectedKeys,
    disabledKeys,
    hiddenKeys = [],
    autoFocus,
    onAction,
    onSelectionChange,
    children
  } = props;

  return (
    <Menu
      className={'max-h-[50vh]'}
      autoFocus={autoFocus}
      selectionMode={selectionMode}
      selectedKeys={selectedKeys}
      disabledKeys={disabledKeys}
      onAction={onAction}
      onSelectionChange={onSelectionChange}
    >
      {children ||
        groups.map((group, i) => (
          <DropdownMenuSection
            key={i}
            items={group.items}
            header={group.header}
            hiddenKeys={hiddenKeys}
            selectionMode={selectionMode}
          />
        ))}
    </Menu>
  );
};

export const DropdownMenuSection: React.FC<{
  items: DropdownMenuItems;
  hidden?: boolean;
  hiddenKeys?: DropdownMenuKey[] | Set<DropdownMenuKey>;
  header?: React.ReactNode;
  selectionMode?: DropdownMenuSelectionMode;
}> = (props) => {
  const { header, items, hiddenKeys = [], selectionMode } = props;
  const isHidden = items.every(
    (item) => item !== DropdownMenuSeparatorPlaceholder && Array.from(hiddenKeys).includes(item.id)
  );

  return (
    <Section className={isHidden ? 'hidden' : 'p-1'}>
      {header ? (
        <Header className={'mb-1 mx-2 text-xs text-gray-500 border border-transparent'}>
          {header}
        </Header>
      ) : null}
      {items.map((item, i) =>
        item === DropdownMenuSeparatorPlaceholder ? (
          <DropdownMenuSeparator key={i} />
        ) : (
          <DropdownMenuItem
            key={item.id}
            item={item}
            hidden={Array.from(hiddenKeys).includes(item.id)}
            selectionMode={selectionMode}
          />
        )
      )}
    </Section>
  );
};

export const DropdownMenuItem: React.FC<{
  item: DropdownMenuItem;
  hidden?: boolean;
  selectionMode?: DropdownMenuSelectionMode;
}> = (props) => {
  const { item, hidden, selectionMode } = props;

  return (
    <MenuItem
      id={item.id}
      className={({ isDisabled, isSelected }) =>
        classNames(
          'group flex items-center rounded box-border outline-none relative',
          'text-sm px-2 py-1 m-0.5 gap-2',
          { 'opacity-50': isDisabled },
          { hidden: hidden },
          { 'font-medium': isSelected },
          { 'hover:bg-black/5': !isSelected || selectionMode === 'multiple' },
          (isSelected && selectionMode === 'single') || isDisabled
            ? 'cursor-default'
            : 'cursor-pointer'
        )
      }
    >
      {({ isSelected }) => (
        <div className={'flex grow justify-between gap-6 items-center'}>
          <div className={'flex grow items-center gap-2 pr-6'}>
            {!selectionMode ? null : isSelected ? (
              <CheckIcon className='h-4 w-4 text-gray-400' />
            ) : (
              <div className='h-4 w-4 inline-block'></div>
            )}
            {item.label}
          </div>
          {item.tooltip ? (
            <>
              <InformationCircleIcon
                data-tooltip-id={`menu-item-tooltip-${item.id}`}
                className={'w-4 h-4 text-gray-400 hover:text-gray-900'}
              />
              <Tooltip
                id={`menu-item-tooltip-${item.id}`}
                place={'right'}
                positionStrategy={'fixed'}
              >
                {item.tooltip}
              </Tooltip>
            </>
          ) : null}
        </div>
      )}
    </MenuItem>
  );
};

export const DropdownMenuSeparator = () => <Separator className='bg-gray-300 h-[1px] mx-2 my-1' />;
