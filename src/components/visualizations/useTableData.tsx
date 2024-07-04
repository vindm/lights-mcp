import { MutableRefObject, useEffect, useRef } from 'react';
import { useIsSSR } from 'react-aria';
import { useWhyDidYouUpdate } from '#/packages/ui';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery';
import type { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ChartType } from '#/src/types/ChartType';
import { DEFAULT_SELECTED_ITEMS_COUNT } from './utils';

export const useTableData = (props: {
  model: AdBreakdownModel;
  defaultSelectedCount?: number;
  disabled?: boolean;
}) => {
  const { model, disabled, defaultSelectedCount = DEFAULT_SELECTED_ITEMS_COUNT } = props;

  const selectedRows = model.modelData.config?.selectedRows;
  const lastResponseItems = useRef<string>(selectedRows?.join(' | ') || '');

  const selectedRowsLimit = Infinity;
  const selectedVisualization = model.modelData.config?.selectedVisualization;
  const selectedColumnsLimit =
    visualizationConfigs[selectedVisualization].axes[AxisAssignment.Y].max ?? Infinity;

  const prevData = useRef<AdBreakdownResult | undefined>(undefined);

  const { data, isLoading, isError } = useAdBreakdownResultQuery(model, ChartType.TABLE, {
    enabled: Boolean(selectedVisualization),
    public: disabled,
    refetchInterval: !prevData.current || prevData.current.completed ? undefined : 10000,
    keepPreviousData: true
  });

  useEffect(() => {
    if (isLoading || (!data && !isError) || (model.modelData.pagination.pageNumber || 0) > 0) {
      return;
    }

    prevData.current = data;

    if (!data?.completed) {
      return;
    }

    if (selectedRows) {
      lastResponseItems.current = selectedRows?.join(' | ');
      return;
    }

    const nextSelectedRows = getSelectedRows(
      data?.result || [],
      model.modelData.config.breakdown,
      model.modelData.config.sort[0],
      defaultSelectedCount,
      lastResponseItems
    );

    if (
      !(model.modelData.config?.selectedRows?.length === 0 && nextSelectedRows.length === 0) &&
      !(
        [...nextSelectedRows].sort().join(' | ') ===
        [...(model.modelData.config?.selectedRows || [])].sort()?.join(' | ')
      )
    ) {
      lastResponseItems.current = nextSelectedRows?.join(' | ');
      model.setSelectedRows(nextSelectedRows);
    }
  }, [data, model.modelData.pagination.pageNumber, selectedRows]);

  useWhyDidYouUpdate('tableD', {
    data,
    ...props.model
  });

  return {
    data,
    isError,
    isLoading: useIsSSR() || isLoading || !model.id,
    selectedRowsLimit,
    selectedColumnsLimit
  };
};

const EMPTY_ROWS: string[] = [];

export const getSelectedRows = (
  data: AdBreakdownResult['result'],
  breakdown: AdBreakdownSpecs['config']['breakdown'],
  sort: AdBreakdownSpecs['config']['sort'][0],
  count: number,
  lastResponseItems: MutableRefObject<string>
) => {
  const visualizedItems = data.filter((item) => {
    return lastResponseItems.current.split(' | ').includes(item[breakdown]);
  });
  let left = count - visualizedItems.length;

  const items = data
    .filter((item) => visualizedItems.includes(item) || left-- > 0)
    .map((it) => it[breakdown])
    .filter(Boolean);

  return items.length ? items : EMPTY_ROWS;
};
