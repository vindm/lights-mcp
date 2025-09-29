import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { cloneElement } from 'react';
import { classNames } from '../../../utils';
import { DragButton } from '../../Button';
import { Icon } from '../../Icon';
import { ListItem, ListReorderableProps } from '../ListReorderable';

type ListItemReorderableProps = {
  item: ListItem;
  ItemComponent: React.ReactElement<{ dragConfig: DragConfig }>;
  icon: ListReorderableProps['icon'];
  items: ListItem[];
  shouldPreventDrag?: (item: ListItem) => boolean;
};

export type DragConfig = {
  renderDragHandle: () => JSX.Element;
  draggableRef: (node: HTMLElement | null) => void;
  draggableStyle: React.CSSProperties;
};

export const ListItemReorderable = ({
  item,
  ItemComponent,
  icon,
  items,
  shouldPreventDrag
}: ListItemReorderableProps) => {
  const {
    setNodeRef: draggableRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging
  } = useSortable({
    id: item.id
  });

  const draggableStyle: React.CSSProperties = {
    transform: CSS.Translate.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1
  };

  const shouldAllowDrag = items.length > 1 && !shouldPreventDrag?.(item);

  return cloneElement(ItemComponent, {
    dragConfig: {
      renderDragHandle: () => {
        return (
          <div className={`flex items-center`}>
            {/* swap between displaying the icon or the drag handle on hover */}
            <span
              className={classNames([
                'inline-flex items-center',
                shouldAllowDrag && 'group-hover:hidden group-focus-within:hidden',
                isDragging && 'hidden'
              ])}
            >
              <Icon icon={icon} />
            </span>

            <span
              {...attributes}
              {...listeners}
              role='button'
              aria-label='Drag'
              tabIndex={0}
              className={classNames([
                'w-4',
                'cursor-grab active:cursor-grabbing inline-flex items-center',
                'hidden',
                shouldAllowDrag && 'group-hover:inline-flex group-focus-within:inline-flex',
                isDragging && 'inline-flex',
                'transition-opacity duration-200 ease-out'
              ])}
            >
              {/* unsure to why, but slot='drag' is required for the drag handle to be draggable */}
              <DragButton slot='drag' size='sm' component='span' />
            </span>
          </div>
        );
      },
      draggableRef,
      draggableStyle
    }
  });
};
