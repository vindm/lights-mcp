import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { scaleOrdinal } from '@visx/scale';
import { useGetQueryResult } from '#/src/api/datamodel';
import { AdBreakdownModel, ChartType } from '#/src/hooks/AdBreakdownModel';
import { ItemVisualized } from '#/src/components/visualizations/types';

export const useVisualizationData = (props: {
  model: AdBreakdownModel;
  selectedChartType: ChartType;
  defaultSelectedCount?: number;
}) => {
  const { model, selectedChartType, defaultSelectedCount = 8 } = props;

  const [visualizedItems, setVisualizedItems] = useState<ItemVisualized[]>([]);
  const { data, isLoading } = useGetQueryResult(model, ChartType.TABLE);

  const lastResponseItems = useRef<string>('');

  const visualizedItemsLimit = Infinity;

  const visualizedItemsColorScale = useMemo(
    () =>
      scaleOrdinal<string, string>({
        domain: visualizedItems.map((item) => item.title),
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

  useEffect(() => {
    const responseItems = data?.result.map((it, i) => ({
      title: it[model.modelData.breakdown],
      countAdId: it.countAdId
    }));

    if (
      responseItems &&
      responseItems.map((it) => it.title).join('') !== lastResponseItems.current
    ) {
      lastResponseItems.current = responseItems.map((it) => it.title).join('');

      const items = responseItems.slice(0, defaultSelectedCount);

      setVisualizedItems(items);
    }
  }, [data, model.modelData.breakdown, defaultSelectedCount]);

  return {
    data,
    isLoading,
    visualizedItems,
    visualizedItemsLimit,
    visualizedItemsColorScale,
    setVisualizedItems,
    handleVisualizedItemsChanged,
    handleAllVisualizedItemsChanged
  };
};
