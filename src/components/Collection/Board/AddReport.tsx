import { PlusIcon } from '@heroicons/react/20/solid';
import React, { useContext, useState } from 'react';
import { useCreateReport } from '#/packages/content-item/hooks/useCreateReport';
import { ContentItem, ContentItemType } from '#/packages/content-item/types/ContentItem';
import { Dropdown, DropdownMenu, classNames } from '#/packages/ui';
import { LineChartIcon } from '#/packages/ui/src/icons/LineChartIcon';
import { TextIcon } from '#/packages/ui/src/icons/TextIcon';
import { BoardContext } from '#/src/components/Collection/Board/BoardContext/BoardContext';

export const AddReport: React.FC<{
  boardId: ContentItem['id'];
  childIdAfter?: ContentItem['id'];
}> = ({ boardId, childIdAfter }) => {
  const { createItem } = useContext(BoardContext);
  const { createReport } = useCreateReport();
  const isVerticalButton = Boolean(childIdAfter);

  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dropdown
      open={isOpen}
      onOpenChange={setIsOpen}
      label={
        isVerticalButton ? null : (
          <span data-userflow-id={'board-add-report'} className='pr-2'>
            Add content
          </span>
        )
      }
      containerClassName={classNames(
        'h-full w-full transition-opacity duration-300',
        isVerticalButton && 'opacity-0 group-hover:opacity-100',
        isOpen && 'opacity-100'
      )}
      data-userflow-id={!isVerticalButton ? 'board-add-report' : undefined}
      tip='Add content'
      buttonClassName={classNames(
        isVerticalButton
          ? 'hidden lg:block h-full w-full px-1 group-hover:opacity-100 bg-transparent hover:bg-primary-100 text-gray-500 hover:text-primary-500'
          : 'w-full bg-primary-100/0 hover:bg-primary-100/50 p-4 py-2 rounded-lg font-medium text-gray-500 hover:text-primary-500 gap-2',
        isVerticalButton
          ? isOpen && 'bg-primary-100 text-primary-500'
          : isOpen && 'bg-primary-100/50 text-primary-500'
      )}
      buttonProps={{ size: isVerticalButton ? 'sm' : 'xl', icon: PlusIcon }}
    >
      <DropdownMenu
        items={[
          {
            icon: LineChartIcon,
            id: 'report',
            label: 'Report',
            onClick: () => {
              createReport(boardId);
            },
            buttonProps: {
              className: 'font-normal'
            }
          },
          {
            icon: TextIcon,
            id: 'text',
            label: 'Text',
            onClick: () => {
              createItem({
                isFolder: false,
                type: ContentItemType.TEXT,
                parentId: boardId,
                childIdAfter
              });
            },
            buttonProps: {
              className: 'font-normal'
            }
          }
        ]}
      />
    </Dropdown>
  );
};
