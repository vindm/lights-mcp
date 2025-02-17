import isEqual from 'lodash.isequal';
import { MutableRefObject, useEffect, useRef, useState } from 'react';
import { useIsSSR } from 'react-aria';
import { visualizationsConfig } from '#/src/config/visualizationsConfig';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import type { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ChartType } from '#/src/types/ChartType';
import { DEFAULT_SELECTED_ITEMS_COUNT, buildDataAxisKey } from './utils';

export const useTableData = (props: {
  model: AdBreakdownModel;
  defaultSelectedCount?: number;
  disabled?: boolean;
}) => {
  const { model, disabled, defaultSelectedCount = DEFAULT_SELECTED_ITEMS_COUNT } = props;

  const config = model.modelData.config;

  const selectedRowsLimit = Infinity;
  const selectedVisualization = config?.selectedVisualization;
  const selectedColumnsLimit =
    visualizationsConfig[selectedVisualization]?.axes[AxisAssignment.Y].max ?? Infinity;

  const [isDataPending, setIsDataPending] = useState(false);

  const { data, isLoading, isWaiting, isError } = useAdBreakdownResultQuery(
    model,
    ChartType.TABLE,
    {
      enabled: Boolean(!model.isProcessing && selectedVisualization),
      public: disabled,
      refetchInterval: isDataPending ? 10000 : undefined,
      keepPreviousData: true
    }
  );

  const selectedRows = config?.selectedRows;
  const pageNumber = model.modelData.pagination?.pageNumber || 0;
  const lastResponseItems = useRef<string>(selectedRows?.join(' | ') || '');

  // Sets selectedRows when selectedRows is undefined
  useEffect(() => {
    if (isLoading || isWaiting || (!data && !isError) || pageNumber > 0) {
      return;
    }

    setIsDataPending(!data?.completed);

    if (!data?.completed) {
      return;
    }

    if (selectedRows) {
      lastResponseItems.current = selectedRows?.join(' | ');
      return;
    }

    const nextSelectedRows = getSelectedRows(
      data?.result || [],
      config?.breakdowns,
      config?.sort[0],
      defaultSelectedCount,
      lastResponseItems
    );

    if (!isEqual(nextSelectedRows, selectedRows)) {
      lastResponseItems.current = nextSelectedRows?.join(' | ');
      model.setSelectedRows(nextSelectedRows);
    }
  }, [data, pageNumber, isError, isLoading, isWaiting]);

  return {
    data,
    isError,
    isLoading: useIsSSR() || isLoading || isWaiting || !model.id,
    selectedRowsLimit,
    selectedColumnsLimit
  };
};

const EMPTY_ROWS: string[] = [];

export const getSelectedRows = (
  data: AdBreakdownResult['result'],
  breakdowns: AdBreakdownSpecs['config']['breakdown'][],
  sort: AdBreakdownSpecs['config']['sort'][0],
  count: number,
  lastResponseItems: MutableRefObject<string>
) => {
  const visualizedItems = data.filter((item) => {
    return lastResponseItems.current.split(' | ').includes(buildDataAxisKey(item, breakdowns));
  });
  let left = count - visualizedItems.length;

  const items = data
    .filter((item) => visualizedItems.includes(item) || left-- > 0)
    .map((it) => buildDataAxisKey(it, breakdowns))
    .filter(Boolean);

  return items.length ? items : EMPTY_ROWS;
};
