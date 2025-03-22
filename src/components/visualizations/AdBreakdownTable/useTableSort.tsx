import type { OnChangeFn, SortingState } from '@tanstack/table-core';
import { useCallback, useMemo } from 'react';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import type { AdBreakdownModel, AdBreakdownSpecsSort } from '#/src/types/AdBreakdownModel';

export const useTableSort = (props: { model: AdBreakdownModel; breakdowns: Breakdown[] }) => {
  const { model, breakdowns } = props;

  const sortConfig = useMemo<SortingState>(() => {
    const sort = Array.isArray(model.modelData.config.sort)
      ? model.modelData.config.sort
      : [model.modelData.config.sort];

    return (sort.filter(Boolean) as AdBreakdownSpecsSort[]).map((it) => ({
      id: it.propertyName,
      desc: it.direction == 'DESC'
    }));
  }, [model.modelData.config.sort]);

  const handleSortChange = useCallback<OnChangeFn<SortingState>>(
    (sort) => {
      const isBreakdown = (id: string) => breakdowns.includes(id as Breakdown);

      const newSort = typeof sort === 'function' ? sort(sortConfig) : sort;
      const addedItem = newSort.filter((it) => !sortConfig.some((s) => s.id === it.id))[0];
      const previousConfigMetricId = sortConfig.findIndex((it) => !isBreakdown(it.id));
      const previousConfigMetric = sortConfig[previousConfigMetricId];

      let finalSort = [...newSort];

      if (previousConfigMetricId !== -1 && addedItem && !isBreakdown(addedItem?.id)) {
        console.log({ previousConfigMetric });

        finalSort = [...sortConfig];

        finalSort[previousConfigMetricId] = addedItem;
      }

      if (finalSort.length === 0) {
        finalSort = [...sortConfig.map((it) => ({ ...it, desc: !it.desc }))];
      }

      const modelSort = finalSort
        .filter(Boolean)
        .sort((a, b) => {
          const aIndex = breakdowns.findIndex((bd) => bd === a.id);
          const bIndex = breakdowns.findIndex((bd) => bd === b.id);
          if (aIndex === -1 && bIndex === -1) return 0;
          if (aIndex === -1) return 1;
          if (bIndex === -1) return -1;
          return aIndex - bIndex;
        })
        .map((it) => ({ propertyName: it.id, direction: it.desc ? 'DESC' : 'ASC' }));

      model.setSorting(modelSort as AdBreakdownSpecsSort[]);
    },
    [sortConfig, model, breakdowns]
  );

  return {
    sortConfig,
    handleSortChange
  };
};
