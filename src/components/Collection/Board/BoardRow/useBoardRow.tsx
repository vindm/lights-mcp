import { useContext } from 'react';
import { DraggableCollectionStartEvent, DroppableCollectionReorderEvent } from 'react-aria';
import {
  DragAndDropOptions,
  DroppableCollectionInsertDropEvent,
  useDragAndDrop
} from 'react-aria-components';
import { BoardContext } from '#/src/components/Collection/Board/BoardContext/BoardContext';
import { IBoardCell } from '#/src/components/Collection/Board/types';
import { parseDropItems } from '#/src/components/Collection/Board/utils/parseDropItems';
import { columnsBase } from '#/src/components/Collection/constants';
import { getNodeByChildKey } from '#/src/components/Collection/utils/getNodeByChildKey';
import { insertCells } from '#/src/components/Collection/utils/insertCells';
import { moveCells } from '#/src/components/Collection/utils/moveCells';

const getDropOperation = () => 'move';
const acceptedDragTypes = ['chart/data'];

export const useBoardRow = (props: Partial<DragAndDropOptions>) => {
  const { tree, setDraggingKeys } = useContext(BoardContext);

  const { dragAndDropHooks } = useDragAndDrop({
    acceptedDragTypes,
    getDropOperation,
    getItems: (keys) =>
      Array.from(keys)
        .map((key) => {
          const cell = tree.getItem(key);

          return cell
            ? {
                'chart/data': JSON.stringify({
                  id: cell.value.id,
                  type: cell.value.type,
                  ratio: cell.value.ratio
                } as IBoardCell)
              }
            : null;
        })
        .filter(Boolean),

    onInsert: async (e: DroppableCollectionInsertDropEvent) => {
      const targetRow = getNodeByChildKey(tree, e.target.key);
      const parsedItems = await parseDropItems(e.items);

      const ratio = Math.floor(columnsBase / (targetRow?.children.length || 1));
      const processedItems = parsedItems.map((item) => ({ ...item, ratio }));

      insertCells(tree, e.target.key, { cells: processedItems }, e.target.dropPosition);
    },

    onReorder: (e: DroppableCollectionReorderEvent) => {
      moveCells(tree, e.target.key, Array.from(e.keys), e.target.dropPosition);
    },
    onDragStart: (e: DraggableCollectionStartEvent) => {
      setDraggingKeys?.(e.keys ? [...e.keys] : null);
    },
    onDragEnd: () => {
      setDraggingKeys?.(null);
    },
    ...props
  });

  return {
    dragAndDropHooks
  };
};
