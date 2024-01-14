import { MutableRefObject, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { scaleOrdinal } from '@visx/scale';
import { AdBreakdownResult, useGetQueryResult } from '#/src/api/datamodel';
import { AdBreakdownModel, AdBreakdownModelValue } from '#/src/hooks/AdBreakdownModel';
import { ItemVisualized } from '#/src/components/visualizations/types';
import { ChartType } from '#/src/types/ChartType';

export const useVisualizationData = (props: {
  model: AdBreakdownModel;
  selectedChartType: ChartType;
  defaultSelectedCount?: number;
}) => {
  const { model, selectedChartType, defaultSelectedCount = 8 } = props;

  const [visualizedItems, setVisualizedItems] = useState<ItemVisualized[]>([]);

  const [loadedData, setLoadedData] = useState<AdBreakdownResult | undefined>(undefined);
  const [processing, setProcessing] = useState(true);

  const lastResponseItems = useRef<string>('');

  const { data, isLoading: isDataLoading } = useGetQueryResult(model, ChartType.TABLE);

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

  useEffect(() => {
    setProcessing(true);

    if (isDataLoading || !data) {
      return;
    }

    const slicedItems = getVisualizedItems(
      data,
      model.modelData.breakdown,
      model.modelData.sort[0],
      defaultSelectedCount,
      lastResponseItems
    );

    if (slicedItems) {
      setVisualizedItems(slicedItems);
    }
    setLoadedData(data);
    setProcessing(false);
  }, [data, isDataLoading]);

  return {
    data: loadedData,
    isLoading: isDataLoading || processing,
    visualizedItems,
    visualizedItemsLimit: Infinity,
    visualizedItemsColorScale,
    setVisualizedItems,
    handleVisualizedItemsChanged,
    handleAllVisualizedItemsChanged
  };
};

const sortItems = (items: AdBreakdownResult['result'], sort: AdBreakdownModelValue['sort'][0]) => {
  return sort
    ? items.sort((a, b) => {
        return (
          (a[sort.field] === b[sort.field] ? 0 : a[sort.field] > b[sort.field] ? -1 : 1) *
          (sort.direction === 'ASC' ? -1 : 1)
        );
      })
    : items;
};

const getVisualizedItems = (
  data: AdBreakdownResult,
  breakdown: AdBreakdownModelValue['breakdown'],
  sort: AdBreakdownModelValue['sort'][0],
  count: number,
  lastResponseItems: MutableRefObject<string>
) => {
  const responseItems = sortItems([...data.result], sort);

  const visualizedItems = responseItems.filter((item) => {
    return lastResponseItems.current.split(' | ').includes(item[breakdown]);
  });

  const slicedItems: ItemVisualized[] =
    sortItems(
      [...visualizedItems, ...responseItems.slice(0, count - visualizedItems.length)],
      sort
    ).map((it) => ({
      breakDown: it[breakdown]
    })) || [];

  const slicedKeys = slicedItems.map((it) => it.breakDown);

  if (slicedKeys.join(' | ') !== lastResponseItems.current) {
    lastResponseItems.current = slicedKeys.join(' | ');

    return slicedItems;
  }

  return null;
};
