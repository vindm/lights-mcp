import React from 'react';
import classNames from 'classnames';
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
export type DropdownMenuItems = (
  | DropdownMenuItem
  | (() => React.ReactNode)
  | typeof DropdownMenuSeparatorPlaceholder
)[];
export type DropdownMenuSelectionMode = 'single' | 'multiple';

export type DropdownMenuProps = {
  items?: DropdownMenuItems;
  selectionMode?: DropdownMenuSelectionMode;
  selectedKeys?: DropdownMenuKey[] | Set<DropdownMenuKey>;
  disabledKeys?: DropdownMenuKey[] | Set<DropdownMenuKey>;
  onAction?: (key: DropdownMenuKey) => void;
  onSelectionChange?: (keys: Selection) => void;
  children?: React.ReactNode;
};

export const DropdownMenu: React.FC<DropdownMenuProps> = (props) => {
  const {
    items,
    selectionMode,
    selectedKeys,
    disabledKeys,
    onAction,
    onSelectionChange,
    children
  } = props;

  return (
    <Menu
      selectionMode={selectionMode}
      selectedKeys={selectedKeys}
      disabledKeys={disabledKeys}
      onAction={onAction}
      onSelectionChange={onSelectionChange}
    >
      {children || <DropdownMenuSection items={items} selectionMode={selectionMode} />}
    </Menu>
  );
};

export const DropdownMenuSection: React.FC<{
  items: DropdownMenuItems;
  header?: React.ReactNode;
  selectionMode?: DropdownMenuSelectionMode;
}> = (props) => {
  const { header, items, selectionMode } = props;

  return (
    <Section>
      {header ? (
        <Header className={'my-1 mx-2 text-sm text-gray-500 border border-transparent'}>
          {header}
        </Header>
      ) : null}
      {items.map((item) =>
        typeof item === 'function' ? (
          item()
        ) : item === DropdownMenuSeparatorPlaceholder ? (
          <DropdownMenuSeparator />
        ) : (
          <DropdownMenuItem item={item} selectionMode={selectionMode} />
        )
      )}
    </Section>
  );
};

export const DropdownMenuItem: React.FC<{
  item: DropdownMenuItem;
  selectionMode?: DropdownMenuSelectionMode;
}> = (props) => {
  const { item, selectionMode } = props;

  return (
    <MenuItem
      id={item.id}
      className={({ isDisabled, isSelected }) =>
        classNames(
          'group flex items-center rounded box-border outline-none relative',
          'text-sm px-2 py-1 m-0.5 gap-2',
          { 'opacity-50': isDisabled },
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
              <CheckIcon className='h-5 w-5 text-gray-500' />
            ) : (
              <div className='h-5 w-5 inline-block'></div>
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
