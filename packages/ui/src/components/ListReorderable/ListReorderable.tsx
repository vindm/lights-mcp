import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  KeyboardSensor,
  PointerSensor,
  pointerWithin,
  useSensor,
  useSensors
} from '@dnd-kit/core';
import { SortableContext, arrayMove } from '@dnd-kit/sortable';
import React, { useMemo, useRef, useState } from 'react';
import { GridList, GridListItem, GridListProps } from 'react-aria-components';
import { IconProps } from '../Icon';
import { ListDropIndicator } from './lib/ListDropIndicator';
import { ListItemReorderable } from './lib/ListItemReorderable';

// as explained here: https://github.com/clauderic/dnd-kit/issues/44#issuecomment-757312037
// there is no out-of-the-box strategy by dnd-kit that supports multi-row of items with dynamic widths
// for this reason we need to disable the strategy and re-order the items on the onDragOver event to
// display where the dragged item would go if dropped
const disableStrategy = () => null;

export type ListItem<T = string> = { id: T; label: string };

export type ListReorderableProps = Omit<GridListProps<ListItem>, 'children'> & {
  items: ListItem[];
  icon: IconProps['icon'];
  renderItem: (item: ListItem, index: number) => JSX.Element;
  onReorder: (items: ListItem[]) => void;
  shouldPreventDrag?: (item: ListItem) => boolean;
};

export const ListReorderable = ({
  items,
  renderItem,
  onReorder,
  icon,
  shouldPreventDrag,
  ...rest
}: ListReorderableProps) => {
  const [draggedItemIndex, setDraggedItemIndex] = useState<number | null>(null);
  const [toIndex, setToIndex] = useState<number | null>(null);
  const [fromIndex, setFromIndex] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const isDragging = fromIndex !== null;
  const dragDirection =
    toIndex !== null && fromIndex !== null && fromIndex < toIndex ? 'right' : 'left';

  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor));

  const itemsIds = useMemo(() => items.map((i) => i.id), [items]);

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    const isSameItem = !over || active.id === over.id;

    if (isSameItem) return;

    const fromIndex = items.findIndex((i) => i.id === active.id);
    const toIndex = items.findIndex((i) => i.id === over.id);
    onReorder(arrayMove<ListItem>(items, fromIndex, toIndex));
    setToIndex(null);
    setFromIndex(null);
  };

  const handleDragStart = ({ active }: DragStartEvent) => {
    setDraggedItemIndex(items.findIndex((i) => i.id === active.id) ?? null);
  };

  const handleDragOver = ({ active, over }: DragOverEvent) => {
    const isSameItem = !over || active.id === over.id;

    if (isSameItem) {
      setToIndex(null);
      return;
    }

    setFromIndex(items.findIndex((i) => i.id === active.id));
    setToIndex(items.findIndex((i) => i.id === over.id));
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={pointerWithin}
      onDragEnd={handleDragEnd}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
    >
      <SortableContext items={itemsIds} strategy={disableStrategy}>
        <GridList {...rest} aria-label='Reorderable list' ref={listRef}>
          {items.map((item, index) => {
            return (
              <GridListItem
                id={item.id}
                textValue={item.label}
                key={item.id}
                className='group relative flex items-center'
              >
                <ListItemReorderable
                  items={items}
                  item={item}
                  ItemComponent={renderItem(item, index)}
                  icon={icon}
                  shouldPreventDrag={shouldPreventDrag}
                />
                {toIndex === index && (
                  <ListDropIndicator dragDirection={dragDirection} listRef={listRef} />
                )}
              </GridListItem>
            );
          })}
        </GridList>
      </SortableContext>

      {draggedItemIndex !== null && isDragging && (
        // for a nicer dragging preview
        <DragOverlay>
          <>
            <ListItemReorderable
              items={items}
              item={items[draggedItemIndex]}
              ItemComponent={renderItem(items[draggedItemIndex], draggedItemIndex)}
              icon={icon}
            />
          </>
        </DragOverlay>
      )}
    </DndContext>
  );
};
