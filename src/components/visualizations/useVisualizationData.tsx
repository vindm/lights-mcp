import { useCallback, useEffect, useRef, useState, useTransition } from 'react';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { useChartSettingsModel } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import { getLimitedVisualizationConfigColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns';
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
};

const EMPTY_DATA: AdBreakdownResult['result'] = [];

// intermediate state
const getState = (model: AdBreakdownModel, type: ChartType) => {
  const state = {} as VisualizationState;

  const { includeThumbnail, modelData } = model;

  state.includeThumbnail = includeThumbnail;

  state.adsAccountId = modelData.config.adsAccountId;
  state.selectedRows = modelData.config.selectedRows || undefined;
  state.loadedBreakdown = modelData.config.breakdown;
  state.visualization = modelData.visualization;

  const tableColumns = modelData.columns.map((column) => column.propertyName);

  const xAxisColumns = getLimitedVisualizationConfigColumns(modelData, AxisAssignment.X, type).map(
    (column) => column.propertyName
  );

  const yAxisColumns = getLimitedVisualizationConfigColumns(modelData, AxisAssignment.Y, type).map(
    (column) => column.propertyName
  );

  const seriesAxisColumns = getLimitedVisualizationConfigColumns(
    modelData,
    AxisAssignment.SERIES,
    type
  ).map((column) => column.propertyName);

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
  selectedColumns: UseSelectedColumnsState[0];
}

export const useVisualizationData = (props: {
  data?: AdBreakdownResult;
  model: AdBreakdownModel;
  type?: ChartType;
  publicMode?: boolean;
  disabled?: boolean;
  enabled?: boolean;
  selectedColumns: UseSelectedColumnsState[0];
}): IVisualizationData => {
  const {
    enabled = true,
    data: initialData,
    isDataLoading: isInitialLoading = !enabled && !initialData,
    selectedColumns: initialSelectedColumns,
    model,
    type = model.modelData.config.selectedVisualization,
    publicMode,
    disabled = false
  } = props;

  const [state, setState] = useState<VisualizationState>(() => getState(model, type));
  const [data, setData] = useState<AdBreakdownResult['result']>(EMPTY_DATA);
  const [selectedColumns, setSelectedColumns] = useState(initialSelectedColumns);

  const workspaceAdsAccount = useWorkspaceAdsAccount(state.adsAccountId);
  const adsAccount = workspaceAdsAccount || model.adsAccount;
  const { modelFieldsMap } = useModelFields(state.adsAccountId);

  const prevDataRef = useRef<AdBreakdownResult | undefined>(initialData);

  const {
    data: loadedData,
    isLoading: isDataLoading,
    isError,
    isWaiting
  } = useAdBreakdownResultQuery(model, type, {
    enabled: Boolean(enabled),
    refetchInterval: !prevDataRef.current || prevDataRef.current.completed ? undefined : 10000,
    public: publicMode
  });
  const [isProcessing, setIsProcessing] = useState<boolean>(!disabled && !loadedData);

  const isFinalLoading = enabled ? isDataLoading : isInitialLoading;
  const isEmpty = !prevDataRef?.current?.result?.length;
  const isEmptyFiltered = isEmpty && model.modelData.config.filters?.length > 0;
  const showPlaceholder =
    (isProcessing || isFinalLoading || !state.selectedRows?.length) && isEmpty;

  const [_, startTransition] = useTransition();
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
        startTransition(() => model.setVisualizationConfig(config));
      },
      [model.setVisualizationConfig]
    ),
    modelFieldsMap
  });

  useEffect(() => {
    const data = loadedData;

    if (!data) {
      return;
    }

    setIsProcessing(!disabled);

    if (data?.result && !isFinalLoading) {
      const state = getState(model, type);

      prevDataRef.current = data;

      setState(state);
      setSelectedColumns(initialSelectedColumns);
      setData(
        (state.selectedRows
          ? data?.result.filter((datum) =>
              state.selectedRows.includes(datum[state.loadedBreakdown])
            )
          : data?.result) || EMPTY_DATA
      );
      setIsProcessing(false);
    }
  }, [loadedData, type, disabled, isFinalLoading, initialSelectedColumns]);

  useEffect(() => {
    const data = initialData;

    if (!data) {
      return;
    }

    setIsProcessing(!disabled);

    if (data?.result && !isFinalLoading) {
      const state = getState(model, type);

      prevDataRef.current = data;

      setState(state);
      setSelectedColumns(initialSelectedColumns);
      setData(
        (state.selectedRows
          ? data?.result.filter((datum) =>
              state.selectedRows.includes(datum[state.loadedBreakdown])
            )
          : data?.result) || EMPTY_DATA
      );
      setIsProcessing(false);
    }
  }, [initialData, type, model.modelData, disabled, isFinalLoading, initialSelectedColumns]);

  // console.log('\n --> Visualization State', {
  //   ...state,
  //   selectedColumns,
  //   data,
  //   isError,
  //   isEmpty,
  //   isEmptyFiltered,
  //   showPlaceholder,
  //   isProcessing,
  //   isLoading: isFinalLoading || isWaiting,
  //   adsAccount,
  //   adsAccountId: adsAccount?.id,
  //   settingsModel
  // });

  return {
    ...state,
    selectedColumns,
    data,
    isError,
    isEmpty,
    isEmptyFiltered,
    showPlaceholder,
    isProcessing,
    isLoading: isFinalLoading || isWaiting,
    adsAccountId: adsAccount?.id,
    settingsModel
  };
};
