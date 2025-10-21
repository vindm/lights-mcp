import { MutableRefObject, useEffect, useState } from 'react';
import { useIsSSR } from 'react-aria';
import { useAdBreakdownResultQuery } from '#/packages/answer/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import type { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { ContentItemType } from '#/packages/content-item';
import type { AdBreakdownModel, AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { AxisAssignment } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { visualizationsConfig } from '#/packages/model/visualizationsConfig';
import { buildDataAxisKey } from '../utils';

export const useTableData = (props: {
  model: AdBreakdownModel;
  defaultSelectedCount?: number;
  disabled?: boolean;
  type?: ContentItemType;
}) => {
  const { model, disabled, type } = props;

  const config = model.modelData.config;

  const selectedRowsLimit = Infinity;
  const selectedVisualization = config?.selectedVisualization;

  const [isDataPending, setIsDataPending] = useState(false);

  const { data, isLoading, isWaiting, isError } = useAdBreakdownResultQuery(
    model,
    ChartType.TABLE,
    {
      enabled: Boolean(!model.isProcessing && selectedVisualization),
      public: disabled,
      refetchInterval: isDataPending ? 10000 : undefined,
      keepPreviousData: true,
      type,
      source: 'useTableData'
    }
  );

  const selectedColumnsLimit =
    selectedVisualization === ChartType.LINE &&
    (data?.result?.length === 1 || model.modelData.config.selectedRows?.length === 1)
      ? Infinity
      : (visualizationsConfig[selectedVisualization]?.axes[AxisAssignment.Y].max ?? Infinity);

  const pageNumber = model.modelData.pagination?.pageNumber || 0;

  useEffect(() => {
    if (isLoading || isWaiting || (!data && !isError) || pageNumber > 0) {
      return;
    }

    setIsDataPending(!data?.completed);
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
  sort: AdBreakdownSpecs['config']['sort'],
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
