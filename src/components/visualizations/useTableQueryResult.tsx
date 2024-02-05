import { MutableRefObject, useEffect, useRef } from 'react';
import { ChartType } from '#/src/types/ChartType';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import type { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery';
import { LINE_METRICS_LIMIT } from './LineChart/uitls';
import { BAR_METRICS_LIMIT } from './BarChart/utils';
import { GALLERY_METRICS_LIMIT } from './GalleryChart/utils';
import { DEFAULT_SELECTED_ITEMS_COUNT } from './utils';

const LimitByChartType: Record<ChartType, number> = {
  [ChartType.LINE]: LINE_METRICS_LIMIT,
  [ChartType.BAR]: BAR_METRICS_LIMIT,
  [ChartType.GALLERY]: GALLERY_METRICS_LIMIT,
  [ChartType.TABLE]: Infinity
};

export const useTableQueryResult = (props: {
  model: AdBreakdownModel;
  defaultSelectedCount?: number;
  disabled?: boolean;
}) => {
  const { model, disabled, defaultSelectedCount = DEFAULT_SELECTED_ITEMS_COUNT } = props;

  const lastResponseItems = useRef<string>('');

  const selectedRows = model.modelData.config?.selectedRows;
  const selectedRowsLimit = Infinity;
  const selectedVisualization = model.modelData.config?.selectedVisualization;
  const selectedColumnsLimit = LimitByChartType[selectedVisualization] || Infinity;

  const { data, isLoading } = useAdBreakdownResultQuery(model, ChartType.TABLE, {
    enabled: Boolean(selectedVisualization),
    public: disabled,
    keepPreviousData: true
  });

  useEffect(() => {
    if (isLoading || !data || selectedRows) {
      return;
    }

    const nextSelectedRows = getSelectedRows(
      data,
      model.modelData.config.breakdown,
      model.modelData.config.sort[0],
      defaultSelectedCount,
      lastResponseItems
    );

    if (nextSelectedRows) {
      model.setSelectedRows(nextSelectedRows);
    }
  }, [data, isLoading]);

  return {
    data: data?.result,
    isLoading,
    selectedRowsLimit,
    selectedColumnsLimit
  };
};

const getSelectedRows = (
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
