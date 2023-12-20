'use client';
import React, { useMemo } from 'react';
import { NodeModel } from '@minoru/react-dnd-treeview';
import { ChevronRightIcon, EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import {
  DocumentChartBarIcon,
  FolderIcon,
  PencilSquareIcon,
  TrashIcon
} from '@heroicons/react/24/outline';
import { ContentItemTreeItem } from '../../types/ContentItemTreeItem';
import { classNames } from '../../utils/classNames';
import { DropdownButtonsMenu, DropdownItem, DropdownMenuSeparatorPlaceholder } from '../Dropdown';
import chartIcon from '../../assets/icoons/chart-line.svg';
import InteractiveComponent from './InteractiveComponent';

type Props = {
  node: NodeModel<ContentItemTreeItem>;
  depth: number;
  isOpen: boolean;
  isSelected: boolean;
  onSelect: (id: NodeModel['id']) => void;
  onToggle: (id: NodeModel['id']) => void;
};

export const ReportMenuItem: React.FC<Props> = ({
  isSelected,
  depth,
  node,
  isOpen,
  onSelect,
  onToggle
}) => {
  const { id, droppable, data, text } = node;
  const indent = depth * 12;
  const to = !data || data.isFolder ? undefined : `/report/${data.index}`;

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggle(id);
  };

  const dropdownItems = useMemo(() => {
    if (!data) {
      return [];
    }

    return [
      data.isFolder && {
        key: 'create report',
        icon: (props) => <DocumentChartBarIcon {...props} />,
        label: 'New report',
        onClick: () => {
          data?.actions.addItem(false);
        }
      },
      data.isFolder && {
        key: 'create folder',
        icon: (props) => <FolderIcon {...props} />,
        label: 'New folder',
        onClick: () => {
          data?.actions.addItem(true);
        }
      },
      data.isFolder && DropdownMenuSeparatorPlaceholder,
      {
        key: 'rename',
        icon: (props) => <PencilSquareIcon {...props} />,
        label: 'Rename',
        onClick: () => {
          data?.actions.openRenameModal();
        }
      },
      {
        key: 'delete',
        icon: (props) => <TrashIcon {...props} />,
        label: 'Delete',
        onClick: () => {
          data?.actions.openDeleteModal();
        }
      }
    ].filter(Boolean);
  }, [data]);

  return (
    <div
      className={classNames(
        'items-center flex h-8 cursor-pointer my-2 font-medium relative rounded-md',
        isSelected && 'bg-black/10 rounded-md',
        !isSelected && 'hover:bg-black/5 rounded-md',
        isOpen && 'font-semibold'
      )}
      style={{ marginLeft: indent }}
      onClick={(e) => (data?.isFolder ? handleToggle(e) : onSelect(node.id))}
    >
      <div
        className={classNames(
          'items-center text-[0] flex h-6 justify-center w-6 transition-transform duration-[linear] delay-[0.1s] rotate-0 mr-1.5 ml-2',
          isOpen && 'rotate-90'
        )}
      >
        {droppable && <ChevronRightIcon className='mx-1 h-4 w-4' />}
        {!data?.isFolder && <img src={chartIcon.src} className='w-3' />}
      </div>
      <InteractiveComponent to={to} isFolder={!!data?.isFolder} text={text} />
      <DropdownButtonsMenu
        buttonProps={{
          plain: true,
          size: 'md',
          width: '56',
          className: 'relative z-10 text-gray-500 mx-3'
        }}
        label={<EllipsisHorizontalIcon className={'h-4 w-4 flex-0'} />}
        items={dropdownItems as DropdownItem[]}
      />
    </div>
  );
};
