import { useCallback, useEffect, useRef, useState, useTransition } from 'react';
import { MenuKey } from '#/packages/ui';
import { getSelectedRows } from '#/src/components/visualizations/useTableQueryResult';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery';
import {
  AdBreakdownModel,
  AdBreakdownSpecsColumn,
  AdBreakdownSpecsVisualization,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import type { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import prepareDataForVisualization from '#/src/utils/prepareDataForVisualization';

type VisualizationState = {
  data: Record<string, any>[];
  keys: string[];
  measurements: string[];
  loadedBreakdown: Breakdown;
  includeThumbnail: boolean;
  selectedRows?: string[];
  visualization: AdBreakdownSpecsVisualization;
  selectedColumns?: AdBreakdownSpecsColumn['propertyName'][];
  xAxisColumns?: AdBreakdownSpecsColumn['propertyName'][];
  yAxisColumns?: AdBreakdownSpecsColumn['propertyName'][];
  seriesAxisColumns?: AdBreakdownSpecsColumn['propertyName'][];
};

const getState = (
  model: AdBreakdownModel,
  type: ChartType,
  queryResult: AdBreakdownResult['result'] = [],
  getKeys?: (state: VisualizationState) => string[]
) => {
  const state = {} as VisualizationState;

  state.selectedRows = model.modelData.config.selectedRows || [];
  state.loadedBreakdown = model.modelData.config.breakdown;
  state.includeThumbnail = model.includeThumbnail();
  state.visualization = model.modelData.visualizations[type];
  state.xAxisColumns = model.getAxisColumns(AxisAssignment.X).map((column) => column.propertyName);
  state.yAxisColumns = model.getAxisColumns(AxisAssignment.Y).map((column) => column.propertyName);
  state.seriesAxisColumns = model
    .getAxisColumns(AxisAssignment.SERIES)
    .filter((column) => !['countAdId', 'thumbnailUrl'].includes(column.propertyName))
    .map((column) => column.propertyName);

  state.data = prepareDataForVisualization(queryResult);
  state.keys = getKeys?.(state) || state.measurements || [];

  return state;
};

export const useVisualizationQueryResult = (props: {
  model: AdBreakdownModel;
  type?: ChartType;
  disabled?: boolean;
  getKeys?: (state: VisualizationState) => string[];
}): VisualizationState & {
  isLoading: boolean;
  result?: AdBreakdownResult;
  setSelectedColumns: (v: MenuKey[]) => void;
} => {
  const { model, type = model.modelData.config.selectedVisualization, disabled, getKeys } = props;

  const {
    data: result,
    isLoading: isDataLoading,
    isError
  } = useAdBreakdownResultQuery(model, type, {
    // enabled: Boolean(model.modelData.config.selectedRows?.length),
    public: disabled
  });

  const queryResult = result?.result;

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [state, setState] = useState<VisualizationState>(
    getState(model, type, queryResult, getKeys)
  );

  const [selectedColumns, _setSelectedColumns] = useState(state.yAxisColumns);

  const setSelectedColumns = useCallback(
    (v: MenuKey[]) => {
      _setSelectedColumns(v as string[]);

      model.setAxisColumns(v as string[], AxisAssignment.Y);
    },
    [model.setAxisColumns]
  );

  useEffect(() => {
    _setSelectedColumns(state.yAxisColumns);
  }, [state.yAxisColumns]);

  useEffect(() => {
    setIsLoading(true);

    if (queryResult) {
      const state = getState(model, type, queryResult, getKeys);

      setState(state);
      setIsLoading(false);
    }
  }, [queryResult]);

  const selectedRows = model.modelData.config?.selectedRows;

  const lastResponseItems = useRef<string>(selectedRows?.join(' | ') || '');
  useEffect(() => {
    if (isLoading || (!queryResult && !isError)) {
      return;
    }

    const nextSelectedRows = getSelectedRows(
      queryResult || [],
      model.modelData.config.breakdown,
      model.modelData.config.sort[0],
      8,
      lastResponseItems
    );

    if (
      !(model.modelData.config?.selectedRows?.length === 0 && nextSelectedRows.length === 0) &&
      !(nextSelectedRows.join(' | ') === model.modelData.config?.selectedRows?.join(' | '))
    ) {
      // debugger;
      model.setSelectedRows(nextSelectedRows);
    }

    lastResponseItems.current = nextSelectedRows.join(' | ');
  }, [queryResult, isLoading]);

  return {
    ...state,
    isLoading: isLoading || isDataLoading,
    result,
    selectedColumns,
    setSelectedColumns
  };
};
