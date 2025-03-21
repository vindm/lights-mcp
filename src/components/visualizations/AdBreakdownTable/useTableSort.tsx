import type { OnChangeFn, SortingState } from '@tanstack/table-core';
import { useCallback, useMemo } from 'react';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';

export const useTableSort = (props: { model: AdBreakdownModel; breakdowns: Breakdown[] }) => {
  const { model, breakdowns } = props;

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
          .sort((a, b) => {
            const aIndex = breakdowns.findIndex((bd) => bd === a.id);
            const bIndex = breakdowns.findIndex((bd) => bd === b.id);
            return aIndex - bIndex;
          })
          .map((it) => ({ propertyName: it.id, direction: it.desc ? 'DESC' : 'ASC' }))
      );
    },
    [sortConfig, breakdowns]
  );

  return {
    sortConfig,
    handleSortChange
  };
};
