import { useCallback, useEffect, useRef, useState } from 'react';
import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { getMeasurementOptions } from '#/src/components/metrics/utils';
import {
  UseSelectedColumnsState,
  useSelectedColumnsState
} from '#/src/components/visualizations/useSelectedColumnsState';
import { useChartSettingsModel } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import { getLimitedVisualizationAxisColumns } from '#/src/hooks/AdBreakdownModel/visualization/axisColumns';
import { useModelFields } from '#/src/hooks/useModelFields';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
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
  adsAccountId?: string;
  measurementOptions?: MetricsDropdownOption[];
};

const EMPTY_DATA: AdBreakdownResult['result'] = [];

// intermediate state
const getState = (model: AdBreakdownModel, type: ChartType, data?: AdBreakdownResult) => {
  const state = {} as VisualizationState;

  const { includeThumbnail, modelData } = model;

  state.includeThumbnail = includeThumbnail;

  state.adsAccountId = modelData.config.adsAccountId;
  state.selectedRows = modelData.config.selectedRows || undefined;
  state.loadedBreakdown = modelData.config.breakdown;
  state.visualization = modelData.visualization;

  const tableColumns = modelData.columns.map((column) => column.propertyName);
  const xAxisColumns = getLimitedVisualizationAxisColumns(modelData, AxisAssignment.X, type).map(
    (column) => column.propertyName
  );

  const yAxisColumns = getLimitedVisualizationAxisColumns(modelData, AxisAssignment.Y, type).map(
    (column) => column.propertyName
  );

  const seriesAxisColumns = getLimitedVisualizationAxisColumns(
    modelData,
    AxisAssignment.SERIES,
    type
  ).map((column) => column.propertyName);

  state.xAxisColumns = xAxisColumns;
  state.yAxisColumns = tableColumns.filter((c) => yAxisColumns.includes(c));
  state.seriesAxisColumns = seriesAxisColumns;

  state.data =
    (state.selectedRows
      ? data?.result.filter((datum) => state.selectedRows.includes(datum[state.loadedBreakdown]))
      : data?.result) || EMPTY_DATA;

  return state;
};

export interface IVisualizationData extends VisualizationState {
  isEmpty: boolean;
  isError: boolean;
  isEmptyFiltered: boolean;
  isLoading: boolean;
  isProcessing: boolean;
  showPlaceholder: boolean;
  selectedColumns: UseSelectedColumnsState[0];
  setSelectedColumns: UseSelectedColumnsState[1];
}

export const useVisualizationData = (props: {
  data?: AdBreakdownResult;
  model: AdBreakdownModel;
  type?: ChartType;
  publicMode?: boolean;
  disabled?: boolean;
}): IVisualizationData => {
  const {
    data: initialData,
    model,
    type = model.modelData.config.selectedVisualization,
    publicMode,
    disabled
  } = props;

  const prevDataRef = useRef<AdBreakdownResult | undefined>(initialData);

  const {
    data: loadedData,
    isLoading: isDataLoading,
    isError,
    isWaiting
  } = useAdBreakdownResultQuery(model, type, {
    enabled: Boolean(!initialData && model.modelData.config.selectedRows),
    refetchInterval: !prevDataRef.current || prevDataRef.current.completed ? undefined : 10000,
    public: publicMode
  });

  const [isProcessing, setIsProcessing] = useState<boolean>(!disabled);
  const [state, setState] = useState<VisualizationState>(() => getState(model, type));

  const adsAccount = useWorkspaceAdsAccount(state.adsAccountId);
  const { modelFields, modelFieldsMap } = useModelFields(state.adsAccountId);
  const measurementOptions = getMeasurementOptions(modelFields);

  const isEmpty = !prevDataRef?.current?.result?.length;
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
    modelFieldsMap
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
    const data = initialData || loadedData;

    setIsProcessing(!disabled);

    if (data?.result) {
      const state = getState(model, type, data);

      prevDataRef.current = data;

      setState(state);
      setIsProcessing(false);
    }
  }, [initialData, loadedData, model.visualizationConfigHash, type, disabled]);

  return {
    ...state,
    isError,
    isEmpty,
    isEmptyFiltered,
    showPlaceholder,
    isProcessing,
    isLoading: isDataLoading || isWaiting,
    adsAccount,
    measurementOptions,
    settingsModel,
    selectedColumns,
    setSelectedColumns
  };
};
