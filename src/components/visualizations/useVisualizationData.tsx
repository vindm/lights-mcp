import { useEffect, useRef, useState } from 'react';
import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { getMeasurementOptions } from '#/src/components/metrics/utils';
import {
  UseSelectedColumnsState,
  useSelectedColumnsState
} from '#/src/components/visualizations/useSelectedColumnsState';
import {
  VisualizationFocusedAxesState,
  useChartSettingsModel,
  useVisualizationFocusedAxesState
} from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import { getVisualizationConfig } from '#/src/hooks/AdBreakdownModel/utils';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import {
  AdBreakdownModel,
  AdBreakdownSpecsColumn,
  AdBreakdownSpecsVisualization,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { AdsAccount } from '#/src/types/AdsAccount';
import type { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';

type VisualizationState = {
  data: Record<string, any>[];
  keys: string[];
  measurements: string[];
  loadedBreakdown: Breakdown | null;
  includeThumbnail: boolean;
  selectedRows?: string[];
  visualization: AdBreakdownSpecsVisualization;
  selectedColumns?: AdBreakdownSpecsColumn['propertyName'][];
  xAxisColumns?: AdBreakdownSpecsColumn['propertyName'][];
  yAxisColumns?: AdBreakdownSpecsColumn['propertyName'][];
  seriesAxisColumns?: AdBreakdownSpecsColumn['propertyName'][];
  settingsModel: AdBreakdownChartSettingsModel;
  focusedAxes: VisualizationFocusedAxesState;
  adsAccount?: AdsAccount;
  modelFieldsMap?: ModelFieldsMap;
  measurementOptions?: MetricsDropdownOption[];
};

// intermediate state
const getState = (model: AdBreakdownModel, type: ChartType) => {
  const state = {} as VisualizationState;

  state.selectedRows = model.modelData.config.selectedRows || undefined;
  state.loadedBreakdown = model.modelData.config.breakdown;
  state.includeThumbnail = model.includeThumbnail;
  state.adsAccount = model.adsAccount;
  state.modelFieldsMap = model.modelFieldsMap;
  state.measurementOptions = getMeasurementOptions(model.modelFields);

  state.visualization = getVisualizationConfig(model.modelData, type);

  const tableColumns = model.modelData.columns.map((column) => column.propertyName);

  const xAxisColumns = model
    .getAxisColumns(AxisAssignment.X, model.modelData.config.selectedVisualization)
    .map((column) => column.propertyName);

  const yAxisColumns = model
    .getAxisColumns(AxisAssignment.Y, model.modelData.config.selectedVisualization)
    .map((column) => column.propertyName);

  const seriesAxisColumns = model
    .getAxisColumns(AxisAssignment.SERIES, model.modelData.config.selectedVisualization)
    .map((column) => column.propertyName);

  state.xAxisColumns = xAxisColumns;
  state.yAxisColumns = tableColumns.filter((c) => yAxisColumns.includes(c));
  state.seriesAxisColumns = seriesAxisColumns;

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
  selectedColumns: UseSelectedColumnsState[0];
  setSelectedColumns: UseSelectedColumnsState[1];
}

export const useVisualizationData = (props: {
  model: AdBreakdownModel;
  type?: ChartType;
  disabled?: boolean;
}): IVisualizationData => {
  const { model, type = model.modelData.config.selectedVisualization, disabled } = props;

  const prevData = useRef<AdBreakdownResult | undefined>(undefined);

  const {
    data,
    isLoading: isDataLoading,
    isError,
    isWaiting
  } = useAdBreakdownResultQuery(model, type, {
    enabled: Boolean(model.modelData.config.selectedRows),
    refetchInterval: !prevData.current || prevData.current.completed ? undefined : 10000,
    public: disabled
  });

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [state, setState] = useState<VisualizationState>(() => getState(model, type));

  const isEmpty = !prevData?.current?.result?.length;
  const isEmptyFiltered = isEmpty && model.modelData.config.filters?.length > 0;
  const showPlaceholder = (isLoading || isDataLoading || !state.selectedRows?.length) && isEmpty;

  const settingsModel = useChartSettingsModel({
    selectedVisualization: type,
    visualization: state.visualization,
    setVisualizationConfig: model.setVisualizationConfig,
    modelFieldsMap: model.modelFieldsMap
  });

  const [selectedColumns, setSelectedColumns] = useSelectedColumnsState(
    state.yAxisColumns as AdBreakdownSpecsColumn['propertyName'][],
    (selectedColumns: AdBreakdownSpecsColumn['propertyName'][]) =>
      model.setVisualizationColumns(selectedColumns, AxisAssignment.Y)
  );

  useEffect(() => {
    setIsLoading(true);

    if (data) {
      prevData.current = data;
    }

    if (data?.result) {
      const state = getState(model, type);

      setState(state);
      setIsLoading(false);
    }
  }, [data, model.modelData, type]);

  const focusedAxes = useVisualizationFocusedAxesState();

  return {
    ...state,
    data: prevData.current?.result || [],
    isError,
    isEmpty,
    isEmptyFiltered,
    showPlaceholder,
    isProcessing: isLoading,
    isLoading: isDataLoading || isWaiting,
    result: data,
    selectedColumns,
    setSelectedColumns,
    settingsModel,
    focusedAxes
  };
};
