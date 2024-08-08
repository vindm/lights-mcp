'use client';
import {
  ChevronRightIcon,
  EllipsisHorizontalIcon,
  EllipsisVerticalIcon
} from '@heroicons/react/20/solid';
import { NodeModel } from '@minoru/react-dnd-treeview';
import React, { useState } from 'react';
import { Button, Dropdown, DropdownMenu, classNames } from '#/packages/ui';
import { LineChartIcon } from '#/src/components/icons/LineChartIcon';
import { NavButton } from '#/src/components/NavButton';
import { useReportDropMenu } from '#/src/components/ReportMenu/useReportDropMenu';
import { ContentItemTreeItem } from '../../types/ContentItemTreeItem';

type Props = {
  node: NodeModel<ContentItemTreeItem>;
  depth: number;
  isOpen: boolean;
  isSelected: boolean;
  onSelect: (id: NodeModel['id']) => void;
  onToggle: (id: NodeModel['id']) => void;
};

export const ReportMenuItem: React.FC<Props> = React.forwardRef<HTMLButtonElement, Props>(
  ({ isSelected, depth, node, isOpen, onSelect, onToggle }, ref) => {
    const { droppable, data, text } = node;
    const indent = depth * 12;

    const [dropOpened, setDropOpened] = useState(false);
    const dropdownItemGroups = useReportDropMenu(data);

    const Component = data?.isFolder
      ? (props) => <Button {...props} onClick={onToggle} />
      : (props) => <NavButton {...props} to={`/report/${node.id}`} onClick={onSelect} />;

    return (
      <div className={'group relative flex my-2'} style={{ marginLeft: indent }}>
        <DragButton ref={ref} dropOpened={dropOpened} />
        <Component
          size={'sm'}
          weight={'ghost'}
          color={'neutral'}
          noBorder
          isActive={isSelected}
          className={classNames(
            'text-left flex flex-1 pl-0 group-hover:pr-16 sm:group-hover:pr-10',
            isOpen ? 'font-semibold' : 'font-medium',
            dropOpened ? 'pr-16 sm:pr-10' : ''
          )}
        >
          <div className={classNames('items-center flex h-4 w-4 justify-center ml-3')}>
            <div className={'shrink-0 sm:group-hover:hidden'}>
              {droppable && (
                <ChevronRightIcon
                  className={classNames('shrink-0 h-4 w-4 transition-all', isOpen && 'rotate-90')}
                />
              )}
              {!data?.isFolder && (
                <LineChartIcon className='w-3 [&>path]:stroke-[2px] text-gray-800' />
              )}
            </div>
          </div>
          <div className={'flex-1 text-black text-sm truncate'}>{text}</div>
        </Component>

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
              'flex items-center absolute right-0 top-1/2 z-10 text-gray-500 mr-0.5 sm:opacity-0 sm:group-hover:opacity-100 -translate-y-1/2',
              dropOpened ? 'sm:opacity-100' : ''
            )
          }}
          icon={EllipsisHorizontalIcon}
        >
          <DropdownMenu groups={dropdownItemGroups} />
        </Dropdown>
      </div>
    );
  }
);

const DragButton = React.forwardRef<HTMLButtonElement>((props, ref) => (
  <Button
    ref={ref}
    size={'sm'}
    noBorder
    className={classNames(
      'cursor-grab items-center text-gray-500 sm:hidden sm:group-hover:flex flex gap-0',
      'absolute top-1/2 z-10 -translate-y-1/2 right-4 p-1 mx-3 sm:mx-2 sm:p-0 sm:right-auto sm:left-0'
    )}
  >
    <EllipsisVerticalIcon className={'w-4 h-4'} />
    <EllipsisVerticalIcon className={'w-4 h-4'} style={{ marginLeft: '-12px' }} />
  </Button>
));
