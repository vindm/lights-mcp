import { useCallback, useEffect, useRef, useState, useTransition } from 'react';
import { useChartSettingsModel } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import { getLimitedVisualizationConfigColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns';
import { useModelFields } from '#/src/hooks/useModelFields';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery';
import { AdBreakdownModel, AxisAssignment } from '#/src/types/AdBreakdownModel';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ChartType } from '#/src/types/ChartType';
import { filterVisualizationDataBySelectedRows } from './filterVisualizationDataBySelectedRows';
import {
  EMPTY_DATA,
  IUseVisualizationDataProps,
  IVisualizationData,
  VisualizationState
} from './types';
import { useNeedToLoadData } from './useNeedToLoadData';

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

export const useVisualizationData = (props: IUseVisualizationDataProps): IVisualizationData => {
  const {
    model,
    type = model.modelData.config.selectedVisualization,
    publicMode,
    enabled = true,
    disabled = false,
    data: initialData,
    isDataLoading: isInitialLoading = !enabled && !initialData,
    selectedColumns: initialSelectedColumns
  } = props;

  const [state, setState] = useState<VisualizationState>(() => getState(model, type));
  const [data, setData] = useState<AdBreakdownResult['result']>(EMPTY_DATA);
  const [selectedColumns, setSelectedColumns] = useState(initialSelectedColumns);

  const adsAccount = useWorkspaceAdsAccount(state.adsAccountId) || model.adsAccount;
  const { modelFieldsMap } = useModelFields(state.adsAccountId);

  const prevDataRef = useRef<AdBreakdownResult | undefined>(initialData);

  const needToLoadData = useNeedToLoadData(initialData, state, model);

  const {
    data: loadedData,
    isLoading: isDataLoading,
    isError,
    isWaiting
  } = useAdBreakdownResultQuery(model, type, {
    enabled: Boolean(enabled && needToLoadData),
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
            columns: prev.visualization?.columns || [],
            config:
              typeof config === 'function'
                ? (config as unknown as any)(prev.visualization?.config || {})
                : config
          }
        }));
        startTransition(() => model.setVisualizationConfig(config));
      },
      [model.setVisualizationConfig]
    ),
    modelFieldsMap
  });

  const updateState = (data: AdBreakdownResult) => {
    if (!data) {
      return;
    }

    setIsProcessing(!disabled);

    if (data?.result && !isFinalLoading) {
      const state = getState(model, type);

      prevDataRef.current = data;

      setState(state);
      setSelectedColumns(initialSelectedColumns);

      setData(filterVisualizationDataBySelectedRows(data, state));
      setIsProcessing(false);
    }
  };

  // update state once loaded data is ready
  useEffect(() => {
    if (needToLoadData && loadedData) {
      updateState(loadedData);
    }
  }, [loadedData, needToLoadData, type, disabled, isFinalLoading, initialSelectedColumns]);

  // update state once initial data is ready
  useEffect(() => {
    if (initialData && !needToLoadData) {
      updateState(initialData);
    }
  }, [
    initialData,
    needToLoadData,
    type,
    model.modelData,
    disabled,
    isFinalLoading,
    initialSelectedColumns
  ]);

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
