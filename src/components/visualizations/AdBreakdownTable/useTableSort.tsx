import type { OnChangeFn, SortingState } from '@tanstack/table-core';
import { useCallback, useMemo } from 'react';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';

export const useTableSort = (props: { model: AdBreakdownModel }) => {
  const { model } = props;

  const sortConfig = useMemo<SortingState>(() => {
    const sort = Array.isArray(model.modelData.config.sort)
      ? model.modelData.config.sort
      : [model.modelData.config.sort];

    return sort
      .filter(Boolean)
      .map((it) => ({ id: it.propertyName, desc: it.direction == 'DESC' }));
  }, [model.modelData.config.sort]);

  const handleSortChange = useCallback<OnChangeFn<SortingState>>(
    (sort) => {
      const newSort = typeof sort === 'function' ? sort(sortConfig) : sort;

      model.setSorting(
        newSort
          .filter(Boolean)
          .map((it) => ({ propertyName: it.id, direction: it.desc ? 'DESC' : 'ASC' }))
      );
    },
    [sortConfig]
  );

  return {
    sortConfig,
    handleSortChange
  };
};
