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
  const selectData = useCallback(
    (data: AdBreakdownResult) => {
      const responseItems: ItemVisualized[] =
        data.result.map((it) => ({
          breakDown: it[model.modelData.breakdown]
        })) || [];

      if (responseItems.map((it) => it.breakDown).join('') !== lastResponseItems.current) {
        lastResponseItems.current = responseItems.map((it) => it.breakDown).join('');

        const items = responseItems.slice(0, defaultSelectedCount);

        setVisualizedItems(items);
      }

      return data;
    },
    [model.modelData.breakdown, defaultSelectedCount]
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
