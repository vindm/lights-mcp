import { MutableRefObject, useEffect, useRef } from 'react';
import { useIsSSR } from 'react-aria';
import { useTablePagination } from '#/src/components/visualizations/AdBreakdownTable/useTablePagination';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery';
import type { AdBreakdownModel, AdBreakdownSpecs, Pagination } from '#/src/types/AdBreakdownModel';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ChartType } from '#/src/types/ChartType';
import { DEFAULT_SELECTED_ITEMS_COUNT, LimitByChartType } from './utils';

export const useTableQueryResult = (props: {
  model: AdBreakdownModel;
  defaultSelectedCount?: number;
  pagination?: Pagination;
  disabled?: boolean;
}) => {
  const { model, disabled, defaultSelectedCount = DEFAULT_SELECTED_ITEMS_COUNT } = props;

  const selectedRows = model.modelData.config?.selectedRows;
  const lastResponseItems = useRef<string>(selectedRows?.join(' | ') || '');

  const selectedRowsLimit = Infinity;
  const selectedVisualization = model.modelData.config?.selectedVisualization;
  const selectedColumnsLimit = LimitByChartType[selectedVisualization] || Infinity;

  const { pagination, handlePaginationChange } = useTablePagination({ model });
  const { data, isLoading, isError } = useAdBreakdownResultQuery(model, ChartType.TABLE, {
    enabled: Boolean(selectedVisualization),
    pagination,
    public: disabled,
    keepPreviousData: true
  });

  useEffect(() => {
    if (isLoading || (!data && !isError)) {
      return;
    }

    const nextSelectedRows = getSelectedRows(
      data,
      model.modelData.config.breakdown,
      model.modelData.config.sort[0],
      defaultSelectedCount,
      lastResponseItems
    );

    if (!(model.modelData.config?.selectedRows?.length === 0 && nextSelectedRows.length === 0)) {
      model.setSelectedRows(nextSelectedRows);
    }
  }, [data, isLoading]);

  return {
    data: data?.result,
    pagination,
    handlePaginationChange,
    isError,
    isLoading: useIsSSR() || isLoading || !model.id,
    selectedRowsLimit,
    selectedColumnsLimit
  };
};

const EMPTY_ROWS = [];

export const getSelectedRows = (
  data?: AdBreakdownResult,
  breakdown: AdBreakdownSpecs['config']['breakdown'],
  sort: AdBreakdownSpecs['config']['sort'][0],
  count: number,
  lastResponseItems: MutableRefObject<string>
) => {
  const responseItems = data?.result || [];

  const visualizedItems = responseItems.filter((item) => {
    return lastResponseItems.current.split(' | ').includes(item[breakdown]);
  });
  const notVisualizedItems = responseItems.filter((item) => {
    return !lastResponseItems.current.split(' | ').includes(item[breakdown]);
  });

  const slicedItems =
    sortItems(
      [...visualizedItems, ...notVisualizedItems.slice(0, count - visualizedItems.length)],
      sort
    ).map((it) => it[breakdown]) || EMPTY_ROWS;

  lastResponseItems.current = slicedItems.join(' | ');

  return slicedItems;
};

export const sortItems = (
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
