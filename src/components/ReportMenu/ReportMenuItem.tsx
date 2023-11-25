'use client';
import React, { ComponentType } from 'react';
import {
  DocumentChartBarIcon,
  FolderIcon,
  PencilSquareIcon,
  TrashIcon,
  ChartBarSquareIcon
} from '@heroicons/react/24/outline';
import { classNames } from '../../utils/classNames';
import { IconDropdown } from '../IconDropdown';
import {
  EllipsisVerticalIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  EllipsisHorizontalIcon
} from '@heroicons/react/20/solid';
import { ContentItemTreeItem } from '../../types/ContentItemTreeItem';
import Link from 'next/link';
import chartIcon from '#/src/assets/icoons/chart-line.svg';
import { DropdownButton, DropdownMenuSeparatorPlaceholder } from '#/src/components/Dropdown';
import { PlusIcon } from '@heroicons/react/24/solid';
import { Dropdown } from '#/src/components/Dropdown';
import { Separator } from 'react-aria-components';
import Button from '#/src/components/Button';

export function getIcon(contentItem: ContentItemTreeItem) {
  if (contentItem.isFolder) {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    return null && <FolderIcon className='w-3' />;
  } else {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    return <img src={chartIcon.src} className='w-3' />;
  }
}

type GetTypeProps = {
  isRenaming: boolean;
  isFolder: boolean;
};

function getType(props: GetTypeProps): ComponentType<any> | 'div' {
  if (props.isRenaming) {
    return 'div';
  }
  if (!props.isFolder) {
    return Link;
  }
  return 'div';
}

type RenderContentItemProps = {
  item: any;
  depth: number;
  children: any;
  title: any;
  context: any;
  arrow: any;
};

export function ReportMenuItem(props: RenderContentItemProps) {
  const { item, depth, children, title, context, arrow } = props;
  const InteractiveComponent = getType({ isRenaming: context.isRenaming, isFolder: item.isFolder });
  const icon = getIcon(item, context);
  const to = item.isFolder ? undefined : `/report/${item.index}`;
  const current = item.data.current;
  const dropdown = [
    item.isFolder && {
      key: 'create report',
      icon: DocumentChartBarIcon,
      label: 'New report',
      onClick: () => {
        item.actions.addItem(false);
      }
    },
    item.isFolder && {
      key: 'create folder',
      icon: FolderIcon,
      label: 'New folder',
      onClick: () => {
        item.actions.addItem(true);
      }
    },
    {
      key: 'rename',
      icon: PencilSquareIcon,
      label: 'Rename',
      onClick: () => {
        item.actions.openRenameModal();
      }
    },
    {
      key: 'delete',
      icon: TrashIcon,
      label: 'Delete',
      onClick: () => {
        item.actions.openDeleteModal();
      }
    }
  ].filter(Boolean);

  return (
    <li
      {...(context.itemContainerWithChildrenProps as any)}
      className={classNames(
        'rct-tree-item-li',
        item.isFolder && 'rct-tree-item-li-isFolder',
        context.isSelected && 'rct-tree-item-li-selected',
        context.isExpanded && 'rct-tree-item-li-expanded',
        context.isFocused && 'rct-tree-item-li-focused',
        context.isDraggingOver && 'rct-tree-item-li-dragging-over',
        context.isSearchMatching && 'rct-tree-item-li-search-match',
        'my-2'
      )}
    >
      <div
        {...(context.itemContainerWithoutChildrenProps as any)}
        style={{ marginLeft: `${depth * 12}px` }}
        className={classNames(
          'rct-tree-item-title-container',
          item.isFolder && 'rct-tree-item-title-container-isFolder',
          context.isSelected && 'rct-tree-item-title-container-selected',
          context.isExpanded && 'rct-tree-item-title-container-expanded',
          context.isFocused && 'rct-tree-item-title-container-focused',
          context.isDraggingOver && 'rct-tree-item-title-container-dragging-over',
          context.isSearchMatching && 'rct-tree-item-title-container-search-match',
          'pl-2 pr-0 py-0.5',
          current ? 'bg-black/10' : 'hover:bg-black/5'
        )}
      >
        {item.isFolder ? (
          context.isExpanded ? (
            <ChevronDownIcon className={'mx-1 h-4 w-4'} />
          ) : (
            <ChevronRightIcon className={'mx-1 h-4 w-4'} />
          )
        ) : (
          ''
        )}
        <div
          className={classNames(
            'rct-tree-item-button flex',
            item.isFolder && 'rct-tree-item-button-isFolder',
            context.isSelected && 'rct-tree-item-button-selected',
            context.isExpanded && 'rct-tree-item-button-expanded',
            context.isFocused && 'rct-tree-item-button-focused',
            context.isDraggingOver && 'rct-tree-item-button-dragging-over',
            context.isSearchMatching && 'rct-tree-item-button-search-match'
          )}
        >
          {item.isFolder ? null : <img src={chartIcon.src} className='w-3' />}
          <InteractiveComponent
            href={to}
            {...(context.interactiveElementProps as any)}
            className={classNames(
              item.isFolder ? '' : 'pl-3',
              context.isExpanded ? 'font-semibold' : 'font-medium',
              'flex-1 text-black text-sm'
            )}
          >
            <div className={'absolute inset-0'} />
            {title}
          </InteractiveComponent>
          <Dropdown
            width={'56'}
            Button={(buttonProps) => (
              <DropdownButton
                size={'md'}
                plain
                {...buttonProps}
                className={classNames(buttonProps.className, 'relative z-10 text-gray-500')}
              >
                <EllipsisHorizontalIcon className={'h-4 w-4 flex-0'} />
              </DropdownButton>
            )}
          >
            {dropdown.map((item, index) => (
              <Button
                key={item.key || index}
                color={'neutral'}
                isActive={item.current}
                className={'font-normal w-full block px-2 py-2 text-sm flex gap-3 rounded'}
                onClick={item.onClick}
              >
                {item.label}
              </Button>
            ))}
          </Dropdown>
        </div>
      </div>
      {children}
    </li>
  );
}
