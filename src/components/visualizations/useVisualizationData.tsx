import { useCallback, useEffect, useRef, useState } from 'react';
import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { getMeasurementOptions } from '#/src/components/metrics/utils';
import {
  UseSelectedColumnsState,
  useSelectedColumnsState
} from '#/src/components/visualizations/useSelectedColumnsState';
import { useChartSettingsModel } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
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
  data: AdBreakdownResult['result'];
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
  adsAccount?: AdsAccount;
  measurementOptions?: MetricsDropdownOption[];
};

const EMPTY_DATA: AdBreakdownResult['result'] = [];

// intermediate state
const getState = (model: AdBreakdownModel, type: ChartType) => {
  const state = {} as VisualizationState;

  state.adsAccount = model.adsAccount;
  state.includeThumbnail = model.includeThumbnail;
  state.selectedRows = model.modelData.config.selectedRows || undefined;
  state.loadedBreakdown = model.modelData.config.breakdown;
  state.visualization = model.modelData.visualization;
  state.measurementOptions = getMeasurementOptions(model.modelFields);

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
  type?: ChartType;
  model: AdBreakdownModel;
  publicMode?: boolean;
  disabled?: boolean;
}): IVisualizationData => {
  const {
    model,
    type = model.modelData.config.selectedVisualization,
    publicMode,
    disabled
  } = props;

  const prevData = useRef<AdBreakdownResult | undefined>(undefined);

  const {
    data,
    isLoading: isDataLoading,
    isError,
    isWaiting
  } = useAdBreakdownResultQuery(model, type, {
    enabled: Boolean(model.modelData.config.selectedRows),
    refetchInterval: !prevData.current || prevData.current.completed ? undefined : 10000,
    public: publicMode
  });

  const [isProcessing, setIsProcessing] = useState<boolean>(!disabled);
  const [state, setState] = useState<VisualizationState>(() => getState(model, type));

  const isEmpty = !prevData?.current?.result?.length;
  const isEmptyFiltered = isEmpty && model.modelData.config.filters?.length > 0;
  const showPlaceholder = (isProcessing || isDataLoading || !state.selectedRows?.length) && isEmpty;

  const settingsModel = useChartSettingsModel({
    selectedVisualization: type,
    visualization: state.visualization,
    setVisualizationConfig: useCallback(
      (config) => {
        setState((prev) => ({
          ...prev,
          visualization: {
            ...prev.visualization,
            config: typeof config === 'function' ? config(prev.visualization?.config || {}) : config
          }
        }));
        model.setVisualizationConfig(config);
      },
      [model.setVisualizationConfig]
    ),
    modelFieldsMap: model.modelFieldsMap
  });

  const [selectedColumns, setSelectedColumns] = useSelectedColumnsState(
    state.yAxisColumns as AdBreakdownSpecsColumn['propertyName'][],
    useCallback(
      (selectedColumns: AdBreakdownSpecsColumn['propertyName'][]) =>
        model.setVisualizationColumns(selectedColumns, AxisAssignment.Y),
      [model.setVisualizationColumns]
    )
  );

  useEffect(() => {
    setIsProcessing(!disabled);

    if (data?.result) {
      prevData.current = data;

      const state = getState(model, type);

      setState(state);
      setIsProcessing(false);
    }
  }, [data, model.visualizationConfigHash, type, disabled]);

  return {
    ...state,
    data: prevData.current?.result || EMPTY_DATA,
    isError,
    isEmpty,
    isEmptyFiltered,
    showPlaceholder,
    isProcessing,
    isLoading: isDataLoading || isWaiting,
    result: data,
    selectedColumns,
    setSelectedColumns,
    settingsModel
  };
};
