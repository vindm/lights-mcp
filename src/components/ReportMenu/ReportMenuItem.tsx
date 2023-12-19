'use client';
import React, { ComponentType } from 'react';
import {
  DocumentChartBarIcon,
  FolderIcon,
  PencilSquareIcon,
  TrashIcon
} from '@heroicons/react/24/outline';
import { classNames } from '../../utils/classNames';
import {
  ChevronDownIcon,
  ChevronRightIcon,
  EllipsisHorizontalIcon
} from '@heroicons/react/20/solid';
import { ContentItemTreeItem } from '../../types/ContentItemTreeItem';
import Link from 'next/link';
import chartIcon from '#/src/assets/icoons/chart-line.svg';
import { DropdownMenuSeparatorPlaceholder } from '#/src/components/Dropdown';

import DropdownButtonsMenu from '#/src/components/Dropdown/DropdownButtonsMenu';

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
  const to = item.isFolder ? undefined : `/report/${item.index}`;
  const current = item.data.current;
  const dropdown = [
    item.isFolder && {
      key: 'create report',
      icon: (props) => <DocumentChartBarIcon {...props} />,
      label: 'New report',
      onClick: () => {
        item.actions.addItem(false);
      }
    },
    item.isFolder && {
      key: 'create folder',
      icon: (props) => <FolderIcon {...props} />,
      label: 'New folder',
      onClick: () => {
        item.actions.addItem(true);
      }
    },
    item.isFolder && DropdownMenuSeparatorPlaceholder,
    {
      key: 'rename',
      icon: (props) => <PencilSquareIcon {...props} />,
      label: 'Rename',
      onClick: () => {
        item.actions.openRenameModal();
      }
    },
    {
      key: 'delete',
      icon: (props) => <TrashIcon {...props} />,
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
          'pl-2 pr-0 py-0.5 truncate',
          current ? 'bg-black/10' : 'hover:bg-black/5'
        )}
      >
        {item.isFolder ? (
          context.isExpanded ? (
            <ChevronDownIcon className={'shrink-0  mx-1 h-4 w-4'} />
          ) : (
            <ChevronRightIcon className={'shrink-0  mx-1 h-4 w-4'} />
          )
        ) : (
          ''
        )}
        <div
          className={classNames(
            'rct-tree-item-button',
            item.isFolder && 'rct-tree-item-button-isFolder',
            context.isSelected && 'rct-tree-item-button-selected',
            context.isExpanded && 'rct-tree-item-button-expanded',
            context.isFocused && 'rct-tree-item-button-focused',
            context.isDraggingOver && 'rct-tree-item-button-dragging-over',
            context.isSearchMatching && 'rct-tree-item-button-search-match',
            'truncate'
          )}
        >
          {item.isFolder ? null : <img src={chartIcon.src} className='shrink-0 w-3' />}
          <InteractiveComponent
            href={to}
            {...(context.interactiveElementProps as any)}
            className={classNames(
              item.isFolder ? '' : 'pl-3',
              context.isExpanded ? 'font-semibold' : 'font-medium',
              'truncate flex-1 text-black text-sm'
            )}
          >
            <div className={'absolute inset-0'} />
            {title}
          </InteractiveComponent>
          <DropdownButtonsMenu
            buttonProps={{
              plain: true,
              size: 'md',
              width: '56',
              className: 'relative z-10 text-gray-500 mx-2'
            }}
            label={<EllipsisHorizontalIcon className={'h-4 w-4 flex-0'} />}
            items={dropdown}
          />
        </div>
      </div>
      {children}
    </li>
  );
}
