import { useCallback, useMemo, useRef, useState } from 'react';
import { scaleOrdinal } from '@visx/scale';
import { AdBreakdownResult, useGetQueryResult } from '#/src/api/datamodel';
import { AdBreakdownModel } from '#/src/hooks/AdBreakdownModel';
import { ItemVisualized } from '#/src/components/visualizations/types';
import { ChartType } from '#/src/types/ChartType';

export const useVisualizationData = (props: {
  model: AdBreakdownModel;
  selectedChartType: ChartType;
  defaultSelectedCount?: number;
}) => {
  const { model, selectedChartType, defaultSelectedCount = 8 } = props;

  const [visualizedItems, setVisualizedItems] = useState<ItemVisualized[]>([]);

  const lastResponseItems = useRef<string>('');

  const sortItems = useCallback(
    (items: AdBreakdownResult['result']) => {
      const sort = model.modelData.sort[0];

      return items.sort((a, b) => {
        return (
          (a[sort.field] === b[sort.field] ? 0 : a[sort.field] > b[sort.field] ? -1 : 1) *
          (sort.direction === 'ASC' ? -1 : 1)
        );
      });
    },
    [model.modelData.sort]
  );

  const selectData = useCallback(
    (data: AdBreakdownResult) => {
      const responseItems = sortItems([...data.result]);

      const visualizedItems = responseItems.filter((item) => {
        return lastResponseItems.current.split(' | ').includes(item[model.modelData.breakdown]);
      });

      const slicedItems: ItemVisualized[] =
        sortItems([
          ...visualizedItems,
          ...responseItems.slice(0, defaultSelectedCount - visualizedItems.length)
        ]).map((it) => ({
          breakDown: it[model.modelData.breakdown]
        })) || [];

      const slicedKeys = slicedItems.map((it) => it.breakDown).sort();

      if (slicedKeys.join(' | ') !== lastResponseItems.current) {
        lastResponseItems.current = slicedKeys.join(' | ');

        setVisualizedItems(slicedItems);
      }

      return data;
    },
    [model.modelData.breakdown, defaultSelectedCount, sortItems]
  );

  const { data, isLoading: isDataLoading } = useGetQueryResult(model, ChartType.TABLE, selectData);

  const visualizedItemsLimit = Infinity;

  const visualizedItemsColorScale = useMemo(
    () =>
      scaleOrdinal<string, string>({
        domain: visualizedItems.map((item) => item.breakDown),
        range:
          selectedChartType === ChartType.BAR
            ? ['primary-5']
            : Array(8)
                .fill('')
                .map((_, i) => `accent-${i + 1}`)
      }),
    [visualizedItems, selectedChartType]
  );

  const handleVisualizedItemsChanged = useCallback(
    (items: ItemVisualized[]) => {
      setVisualizedItems(items);
    },
    [defaultSelectedCount]
  );

  const handleAllVisualizedItemsChanged = useCallback(
    (items: ItemVisualized[]) => {
      setVisualizedItems(items.slice(0, defaultSelectedCount));
    },
    [defaultSelectedCount]
  );

  return {
    data,
    isLoading: isDataLoading,
    visualizedItems,
    visualizedItemsLimit,
    visualizedItemsColorScale,
    setVisualizedItems,
    handleVisualizedItemsChanged,
    handleAllVisualizedItemsChanged
  };
};
