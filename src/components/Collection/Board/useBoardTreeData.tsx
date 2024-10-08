'use client';
import isEqual from 'lodash.isequal';
import { useEffect, useMemo, useRef } from 'react';
import { Key } from 'react-aria-components';
import { useTreeData } from 'react-stately';
import { IBoardItemData, IBoardRow } from '#/src/components/Collection/Board/types';
import { buildRowsList } from '#/src/components/Collection/utils/buildRowsList';
import { getChildrenFromTree } from '#/src/components/Collection/utils/getChildrenFromTree';
import { getLayoutFromTree } from '#/src/components/Collection/utils/getLayoutFromTree';

const getKey = (item: IBoardRow) => item.id;

const getChildren = (item: IBoardRow) => item.cells as IBoardRow[];

export const useBoardTreeData = <T extends IBoardItemData>(props: {
  initialItems?: string[];
  initialLayout?: IBoardRow[];
  getItemData: (id: Key) => T | undefined;
  onChange?: (config: { layout: IBoardRow[]; children: Key[] }) => void;
  enabledSync?: boolean;
}) => {
  const { initialItems, initialLayout, enabledSync, getItemData, onChange } = props;

  const layout = useMemo<IBoardRow[] | null>(
    () =>
      !initialItems
        ? initialLayout
        : (initialItems &&
            buildRowsList(
              (initialItems || []).map(getItemData).filter(Boolean) as T[],
              initialLayout || []
            )) ||
          null,
    [initialItems?.join(''), initialLayout]
  );

  const tree = useTreeData<IBoardRow>({
    initialItems: layout || undefined,
    getKey,
    getChildren
  });

  const initialItemsRef = useRef<string[] | undefined>(initialItems || undefined);
  const initialLayoutRef = useRef<IBoardRow[] | undefined>(initialLayout || undefined);

  const layoutRef = useRef<IBoardRow[] | null>(layout);
  const itemsRef = useRef<(string | number)[] | null>(
    layout?.map((item) => item.cells.map((cell) => cell.id)).flat() || []
  );

  // external update
  useEffect(() => {
    if (
      !enabledSync ||
      (isEqual(initialItems || [], initialItemsRef.current) &&
        isEqual(initialLayout || [], initialLayoutRef.current))
    ) {
      return;
    }

    const nextLayout =
      (initialItems &&
        buildRowsList(
          (initialItems || []).map(getItemData).filter(Boolean) as T[],
          initialLayout || []
        )) ||
      null;

    if (nextLayout && !isEqual(nextLayout, layoutRef.current)) {
      layoutRef.current = nextLayout;
      itemsRef.current = nextLayout.map((item) => item.cells.map((cell) => cell.id)).flat();

      tree.remove(...tree.items.map((item) => item.value.id));
      tree.append(null, ...nextLayout);
    }

    initialItemsRef.current = initialItems;
    initialLayoutRef.current = initialLayout;
  }, [initialItems, initialLayout, enabledSync]);

  // internal update
  useEffect(() => {
    if (!initialItems) {
      return;
    }

    const children = getChildrenFromTree(tree);
    const layout = getLayoutFromTree(tree);

    if (isEqual(layoutRef.current, layout) && isEqual(itemsRef.current, children)) {
      return;
    }

    layoutRef.current = layout;
    itemsRef.current = children;

    onChange?.({ layout, children });
  }, [tree.items, onChange, enabledSync]);

  return {
    tree
  };
};
