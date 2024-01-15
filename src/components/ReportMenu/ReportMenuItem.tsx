'use client';
import React, { useMemo, useState } from 'react';
import { NodeModel } from '@minoru/react-dnd-treeview';
import { ChevronRightIcon, EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import {
  DocumentChartBarIcon,
  FolderIcon,
  PencilSquareIcon,
  TrashIcon
} from '@heroicons/react/24/outline';
import { Button, classNames, Dropdown, DropdownMenu, IMenuItemsGroup } from '#/packages/ui';
import chartIcon from '../../assets/icons/chart-line.svg';
import { ContentItemTreeItem } from '../../types/ContentItemTreeItem';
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

  const [dropOpened, setDropOpened] = useState(false);
  const dropdownItemGroups = useMemo(() => {
    if (!data) {
      return [];
    }

    return [
      data.isFolder && {
        items: [
          {
            id: 'create report',
            icon: (props) => <DocumentChartBarIcon {...props} />,
            label: 'New report',
            onClick: () => {
              data?.actions.addItem(false);
            }
          },
          {
            id: 'create folder',
            icon: (props) => <FolderIcon {...props} />,
            label: 'New folder',
            onClick: () => {
              data?.actions.addItem(true);
            }
          }
        ]
      },
      {
        items: [
          {
            id: 'rename',
            icon: (props) => <PencilSquareIcon {...props} />,
            label: 'Rename',
            onClick: () => {
              data?.actions.openRenameModal();
            }
          },
          {
            id: 'delete',
            icon: (props) => <TrashIcon {...props} />,
            label: 'Delete',
            onClick: () => {
              data?.actions.openDeleteModal();
            }
          }
        ]
      }
    ].filter(Boolean);
  }, [data]) as IMenuItemsGroup[];

  return (
    <div className={'group relative flex my-2'} style={{ paddingLeft: indent }}>
      <Button
        size={'md'}
        weight={'ghost'}
        color={'neutral'}
        noBorder
        isActive={isSelected}
        component={'button'}
        className={classNames(
          'text-left flex flex-1 pl-0 group-hover:pr-10',
          isOpen ? 'font-semibold' : 'font-medium',
          dropOpened ? 'pr-10' : ''
        )}
        onClick={(e) => (data?.isFolder ? handleToggle(e) : onSelect(node.id))}
      >
        <div
          className={classNames(
            'items-center text-[0] flex h-6 w-4 justify-center transition-transform duration-[linear] delay-[0.1s] rotate-0 ml-3',
            isOpen && 'rotate-90'
          )}
        >
          {droppable && <ChevronRightIcon className='shrink-0 h-4 w-4' />}
          {!data?.isFolder && <img src={chartIcon.src} className='w-3' />}
        </div>
        <InteractiveComponent to={to} isFolder={!!data?.isFolder} text={text} />
      </Button>
      <Dropdown
        size={'sm'}
        type={'menu'}
        color={'neutral'}
        weight={'ghost'}
        onOpenChange={setDropOpened}
        buttonProps={{
          flex: true,
          noBorder: true,
          className: classNames(
            'absolute right-0 top-0 z-10 text-gray-500 mr-0.5 my-0.5 opacity-0 group-hover:opacity-100',
            dropOpened ? 'opacity-100' : ''
          )
        }}
        icon={EllipsisHorizontalIcon}
      >
        <DropdownMenu groups={dropdownItemGroups} />
      </Dropdown>
    </div>
  );
};
