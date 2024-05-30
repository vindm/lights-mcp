import { useCallback, useEffect, useRef, useState } from 'react';
import { MenuKey } from '#/packages/ui';
import { useChartSettingsModel } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import { getVisualizationConfig } from '#/src/hooks/AdBreakdownModel/utils';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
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
  settingsModel: AdBreakdownChartSettingsModel;
};

const getState = (
  model: AdBreakdownModel,
  type: ChartType,
  queryResult: AdBreakdownResult['result'] = [],
  getKeys?: (state: VisualizationState) => string[]
) => {
  const state = {} as VisualizationState;

  state.selectedRows = model.modelData.config.selectedRows || undefined;
  state.loadedBreakdown = model.modelData.config.breakdown;
  state.includeThumbnail = model.includeThumbnail();
  state.visualization = getVisualizationConfig(model.modelData, type);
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

export interface IVisualizationData extends VisualizationState {
  isEmpty: boolean;
  isError: boolean;
  isEmptyFiltered: boolean;
  isLoading: boolean;
  isProcessing: boolean;
  showPlaceholder: boolean;
  result?: AdBreakdownResult;
  setSelectedColumns: (v: MenuKey[]) => void;
}

export const useVisualizationData = (props: {
  model: AdBreakdownModel;
  type?: ChartType;
  disabled?: boolean;
  getKeys?: (state: VisualizationState) => string[];
}): IVisualizationData => {
  const { model, type = model.modelData.config.selectedVisualization, disabled, getKeys } = props;

  const prevData = useRef<AdBreakdownResult | undefined>(undefined);
  const {
    data,
    isLoading: isDataLoading,
    isError,
    isWaiting
  } = useAdBreakdownResultQuery(model, type, {
    enabled: Boolean(model.modelData.config.selectedRows),
    refetchInterval: !prevData.current || prevData.current.completed ? 60000 : 10000,
    public: disabled
  });

  const queryResult = data?.result;

  const [focusedKey, setFocusedKey] = useState(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [state, setState] = useState<VisualizationState>(
    getState(model, type, queryResult, getKeys)
  );

  const isEmpty = !state.data?.length;
  const isEmptyFiltered = isEmpty && model.modelData.config.filters?.length > 0;
  const showPlaceholder = (isLoading || isDataLoading || !state.selectedRows?.length) && isEmpty;

  const [selectedColumns, _setSelectedColumns] = useState(state.yAxisColumns);

  const settingsModel = useChartSettingsModel({ visualization: state.visualization, model });

  const setSelectedColumns = useCallback(
    (v: MenuKey[]) => {
      _setSelectedColumns(v as string[]);

      model.setVisualizationColumns(v as string[], AxisAssignment.Y);
    },
    [model.setVisualizationColumns]
  );

  useEffect(() => {
    _setSelectedColumns(state.yAxisColumns);
  }, [state.yAxisColumns]);

  useEffect(() => {
    setIsLoading(true);

    if (data) {
      prevData.current = data;
    }

    if (queryResult) {
      const state = getState(model, type, queryResult, getKeys);

      setState(state);
      setIsLoading(false);
    }
  }, [data, model, type]);

  return {
    ...state,
    isError,
    isEmpty,
    isEmptyFiltered,
    showPlaceholder,
    isProcessing: isLoading,
    isLoading: isDataLoading || isWaiting,
    result: data,
    selectedColumns,
    setSelectedColumns,
    focusedKey,
    setFocusedKey,
    settingsModel
  };
};
