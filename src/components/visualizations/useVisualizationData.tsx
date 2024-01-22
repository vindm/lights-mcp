import { MutableRefObject, useEffect, useMemo, useRef, useState } from 'react';
import { scaleOrdinal } from '@visx/scale';
import { AdBreakdownResult, useGetQueryResult } from '#/src/api/datamodel';
import { ChartType } from '#/src/types/ChartType';
import { AdBreakdownModel, AdBreakdownModelValue } from '#/src/types/AdBreakdownModel';
import { DEFAULT_SELECTED_ITEMS_COUNT } from './utils';

export const useVisualizationData = (props: {
  model: AdBreakdownModel;
  selectedChartType: ChartType;
  defaultSelectedCount?: number;
}) => {
  const { model, selectedChartType, defaultSelectedCount = DEFAULT_SELECTED_ITEMS_COUNT } = props;

  const [loadedData, setLoadedData] = useState<AdBreakdownResult | undefined>(undefined);
  const [processing, setProcessing] = useState(true);

  const lastResponseItems = useRef<string>('');

  const { data, isLoading: isDataLoading } = useGetQueryResult(model, ChartType.TABLE, {
    enabled: Boolean(model.modelData.selectedChartType)
  });

  const visualizedItemsColorScale = useMemo(
    () =>
      scaleOrdinal<string, string>({
        domain: model.modelData.visualizedItems || [],
        range:
          selectedChartType === ChartType.BAR
            ? ['primary-5']
            : Array(8)
                .fill('')
                .map((_, i) => `accent-${i + 1}`)
      }),
    [model.modelData.visualizedItems, selectedChartType]
  );

  useEffect(() => {
    setProcessing(true);

    if (isDataLoading || !data) {
      return;
    }

    if (!model.modelData.visualizedItems) {
      const slicedItems = getVisualizedItems(
        data,
        model.modelData.breakdown,
        model.modelData.sort[0],
        defaultSelectedCount,
        lastResponseItems
      );

      if (slicedItems) {
        model.setVisualizedItems(slicedItems);
      }
    }

    setLoadedData(data);
    setProcessing(false);
  }, [data, isDataLoading]);

  return {
    data: loadedData,
    isLoading: isDataLoading || processing,
    visualizedItemsLimit: Infinity,
    visualizedItemsColorScale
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
  const responseItems = data.result;

  const visualizedItems = responseItems.filter((item) => {
    return lastResponseItems.current.split(' | ').includes(item[breakdown]);
  });

  const slicedItems =
    sortItems(
      [...visualizedItems, ...responseItems.slice(0, count - visualizedItems.length)],
      sort
    ).map((it) => it[breakdown]) || [];

  if (slicedItems.join(' | ') !== lastResponseItems.current) {
    lastResponseItems.current = slicedItems.join(' | ');

    return slicedItems;
  }

  return null;
};
