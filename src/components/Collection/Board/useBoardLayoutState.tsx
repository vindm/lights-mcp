import { useMemo, useState } from 'react';
import { Key } from 'react-aria-components';

export const useBoardLayoutState = () => {
  const [draggingKeys, setDraggingKeys] = useState<Key[] | null>(null);
  const [resizingCellKey, setResizingCellKey] = useState<Key | null>(null);
  const [resizingRowKey, setResizingRowKey] = useState<Key | null>(null);

  const state = useMemo(
    () => ({
      draggingKeys,
      setDraggingKeys,
      resizingCellKey,
      setResizingCellKey,
      resizingRowKey,
      setResizingRowKey
    }),
    [
      draggingKeys,
      setDraggingKeys,
      resizingCellKey,
      setResizingCellKey,
      resizingRowKey,
      setResizingRowKey
    ]
  );

  return state;
};
