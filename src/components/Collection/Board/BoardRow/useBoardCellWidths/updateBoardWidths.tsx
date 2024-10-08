import { Key } from 'react-aria-components';
import { IBoardCell } from '#/src/components/Collection/Board/types';
import { getMaxCellWidth } from '#/src/components/Collection/Board/utils/getMaxCellWidth';
import { getMinCellWidth } from '#/src/components/Collection/Board/utils/getMinCellWidth';

export const updateBoardWidths = (props: {
  id: Key;
  items: IBoardCell[];
  widths: Record<string, number>;
  width: number;
  rowWidth: number;
}) => {
  const { id, items, widths, width, rowWidth } = props;

  const currentWidth = widths[id] || 0;
  const nextWidth = Math.round(width);

  const nextWidths: Record<Key, number> | null = {};

  const itemIndex = items.findIndex((item) => item.id === id);

  const processSiblingItem = (id: Key, delta: number) => {
    const currentWidth = widths[id];
    const minWidth = getMinCellWidth(id, items, rowWidth);
    const diff = Math.min(delta, currentWidth - minWidth);

    if (diff > 0) {
      nextWidths[id] = currentWidth - diff;
      delta -= diff;
    }

    return delta;
  };

  const processItem = (id: Key, delta: number) => {
    nextWidths[id] = Math.min((widths[id] ?? 0) + delta, getMaxCellWidth(id, items, rowWidth));
  };

  const shift = nextWidth - currentWidth;

  if (shift > 0) {
    let delta = shift;
    for (let i = itemIndex + 1; i < items.length && delta > 0; i++) {
      delta = processSiblingItem(items[i].id, delta);
    }
    processItem(items[itemIndex].id, shift - delta);
  } else if (shift < 0) {
    let delta = shift * -1;
    for (let i = itemIndex; i >= 0 && delta > 0; i--) {
      delta = processSiblingItem(items[i].id, delta);
    }
    processItem(items[itemIndex + 1].id, shift * -1 - delta);
  }

  return { ...widths, ...nextWidths };
};
