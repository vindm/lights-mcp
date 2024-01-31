import { MutableRefObject, useEffect, useMemo, useRef, useState } from 'react';
import { scaleOrdinal } from '@visx/scale';
import { ChartType } from '#/src/types/ChartType';
import { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { DEFAULT_SELECTED_ITEMS_COUNT } from './utils';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery';

export const useVisualizationData = (props: {
  model: AdBreakdownModel;
  defaultSelectedCount?: number;
  disabled?: boolean;
}) => {
  const { model, disabled, defaultSelectedCount = DEFAULT_SELECTED_ITEMS_COUNT } = props;

  // const [loadedData, setLoadedData] = useState<AdBreakdownResult | undefined>(undefined);
  // const [processing, setProcessing] = useState(true);

  const lastResponseItems = useRef<string>('');

  const selectedVisualization = model.modelData.config?.selectedVisualization;
  const selectedRows = model.modelData.config?.selectedRows;

  const { data, isLoading } = useAdBreakdownResultQuery(model, ChartType.TABLE, {
    enabled: Boolean(selectedVisualization),
    public: disabled,
    keepPreviousData: true
  });

  const visualizedItemsColorScale = useMemo(
    () =>
      scaleOrdinal<string, string>({
        domain: selectedRows || [],
        range:
          selectedVisualization === ChartType.BAR
            ? ['primary-5']
            : Array(8)
                .fill('')
                .map((_, i) => `accent-${i + 1}`)
      }),
    [selectedRows, selectedVisualization]
  );

  useEffect(() => {
    if (isLoading || !data || selectedRows) {
      return;
    }

    // setProcessing(true);

    const slicedItems = getVisualizedItems(
      data,
      model.modelData.config.breakdown,
      model.modelData.config.sort[0],
      defaultSelectedCount,
      lastResponseItems
    );

    if (slicedItems) {
      model.setSelectedRows(slicedItems);
    }

    // setLoadedData(data);
    // setProcessing(false);
  }, [data, isLoading]);

  return {
    data,
    isLoading,
    visualizedItemsLimit: Infinity,
    visualizedItemsColorScale
  };
};

const sortItems = (
  items: AdBreakdownResult['result'],
  sort: AdBreakdownSpecs['config']['sort'][0]
) => {
  return sort
    ? items.sort((a, b) => {
        return (
          (a[sort.propertyName] === b[sort.propertyName]
            ? 0
            : a[sort.propertyName] > b[sort.propertyName]
              ? -1
              : 1) * (sort.direction === 'ASC' ? -1 : 1)
        );
      })
    : items;
};

const getVisualizedItems = (
  data: AdBreakdownResult,
  breakdown: AdBreakdownSpecs['config']['breakdown'],
  sort: AdBreakdownSpecs['config']['sort'][0],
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
