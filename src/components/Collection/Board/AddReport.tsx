import { PlusIcon } from '@heroicons/react/20/solid';
import React, { useContext } from 'react';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { Button } from '#/packages/ui';
import { BoardContext } from '#/src/components/Collection/Board/BoardContext/BoardContext';

export const AddReport: React.FC<{
  boardId: ContentItem['id'];
  childIdAfter?: ContentItem['id'];
}> = ({ boardId, childIdAfter }) => {
  const { createItem, isItemCreating } = useContext(BoardContext);

  const isVerticalButton = Boolean(childIdAfter);

  return (
    <Button
      isStatic={isItemCreating}
      isLoading={isItemCreating}
      className={
        isVerticalButton
          ? 'hidden lg:block h-full w-full px-1 group-hover:opacity-100 bg-transparent hover:bg-primary-100 text-gray-500 hover:text-primary-500'
          : 'w-full bg-primary-100/0 hover:bg-primary-100/50 p-4 py-2 rounded-lg font-medium text-gray-500 hover:text-primary-500 gap-2'
      }
      size={isVerticalButton ? 'sm' : 'xl'}
      icon={PlusIcon}
      onClick={() => {
        createItem({ isFolder: false, parentId: boardId, childIdAfter });
      }}
    >
      {isVerticalButton ? null : (
        <span data-userflow-id={'board-add-report'} className='pr-2'>
          Add report
        </span>
      )}
    </Button>
  );
};
