import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAdBreakdownResultQuery } from '#/packages/answer/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import type { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { ContentItemType } from '#/packages/content-item';
import { shouldIncludeThumbnail } from '#/packages/model/hooks/AdBreakdownModel/utils';
import { useSettingsModel } from '#/packages/model/hooks/useSettingsModel';
import {
  AdBreakdownModel,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { useExcludeData } from '#/src/components/visualizations/useExcludeData';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import {
  EMPTY_DATA,
  VisualizationState,
  getState,
  useDataHandler
} from '#/src/components/visualizations/useVisualizationData/useDataHandler';
import {
  DEFAULT_SELECTED_ITEMS_COUNT,
  buildDataAxisKey
} from '#/src/components/visualizations/utils';
import { useIncludeData } from '../useIncludeData';

export interface IVisualizationData extends VisualizationState {
  isEmpty: boolean;
  isError: boolean;
  isEmptyFiltered: boolean;
  isLoading: boolean;
  isProcessing: boolean;
  showPlaceholder: boolean;
  selectedColumns?: UseSelectedColumnsState[0];
}

export interface IUseVisualizationDataProps {
  enabled?: boolean;
  data?: AdBreakdownResult;
  isDataLoading?: boolean;
  selectedColumns?: AdBreakdownSpecsColumn['propertyName'][];
  model: AdBreakdownModel;
  type?: ChartType;
  disabled?: boolean;
  publicMode?: boolean;
  shouldUseInitialData?: boolean;
  disableLoaderWithoutTable?: boolean;
  reportType?: ContentItemType;
}

export const useVisualizationData = (props: IUseVisualizationDataProps) => {
  const {
    model,
    type = model.modelData.config.selectedVisualization,
    publicMode,
    enabled = true,
    disabled = false,
    shouldUseInitialData = false,
    data: initialData,
    isDataLoading: isInitialLoading = !enabled && !initialData,
    selectedColumns: initialSelectedColumns,
    reportType
  } = props;

  const [state, setState] = useState<VisualizationState>(() => getState(model, type));
  const [data, setData] = useState<AdBreakdownResult['result']>(EMPTY_DATA);
  const [selectedColumns, setSelectedColumns] = useState(initialSelectedColumns);

  const { modelFieldsMap, isLoading: isModelFieldsLoading } = useModelFieldsByAdsAccountIds(
    state.adsAccountIds
  );

  const prevDataRef = useRef<AdBreakdownResult | undefined>(
    initialData && !shouldUseInitialData
      ? { ...initialData, result: initialData.result.slice(0, DEFAULT_SELECTED_ITEMS_COUNT) }
      : undefined
  );

  const canUseInitialData =
    shouldUseInitialData ||
    model.modelData.visualization?.columns.every((c) =>
      model.modelData.columns.some((cc) => cc.propertyName === c.propertyName)
    );

  const needToLoadData = !canUseInitialData || (!initialData && !isInitialLoading);
  const requestEnabled = Boolean(enabled && needToLoadData && !model.isProcessing);

  const {
    data: loadedData,
    isLoading: isDataLoading,
    isError,
    isWaiting
  } = useAdBreakdownResultQuery(model, type, {
    enabled: requestEnabled,
    refetchInterval: !prevDataRef.current || prevDataRef.current.completed ? undefined : 10000,
    public: publicMode,
    type: reportType
  });

  const finalData = requestEnabled ? loadedData : initialData;

  const isDataSyncCompleted = finalData?.completed ?? true;
  const dataSyncPercentage = finalData?.percentage ?? (isDataSyncCompleted ? 1 : 0);

  const isEmpty = !prevDataRef?.current?.result?.length;
  const isEmptyFiltered = isEmpty && model.modelData.config.filters?.length > 0;

  const isFinalLoading = requestEnabled ? isDataLoading : isInitialLoading;

  const selectedRows = useMemo(
    () =>
      Array.from(
        new Set(
          finalData?.result
            ?.map((item) => buildDataAxisKey(item, state.loadedBreakdowns))
            .filter(Boolean)
        )
      ),
    [finalData, state.loadedBreakdowns]
  );

  const settingsModel = useSettingsModel({
    type,
    state,
    setState,
    model,
    modelFieldsMap
  });

  const { handleDataChange, isProcessing } = useDataHandler({
    type,
    model,
    disabled: disabled || !needToLoadData,
    isLoading: isFinalLoading,
    onDataChange: useCallback((data: AdBreakdownResult) => {
      prevDataRef.current = data;
    }, []),
    onSelectedDataChange: useCallback(
      (data: AdBreakdownResult['result']) => {
        setSelectedColumns(initialSelectedColumns);
        setData(data);
      },
      [initialSelectedColumns]
    ),
    onStateChange: setState
  });

  const showPlaceholder = isModelFieldsLoading || ((isProcessing || isFinalLoading) && isEmpty);

  useEffect(() => {
    if (loadedData && needToLoadData) {
      handleDataChange(loadedData);
    }
  }, [
    loadedData,
    needToLoadData,
    type,
    disabled,
    isFinalLoading,
    initialSelectedColumns,
    handleDataChange
  ]);

  useEffect(() => {
    if (initialData && !needToLoadData) {
      handleDataChange({
        ...initialData,
        result: shouldUseInitialData
          ? initialData.result
          : initialData.result.slice(
              0,
              settingsModel?.modelValue?.[AxisAssignment.X]?.[0]?.numberAdsLoaded ||
                DEFAULT_SELECTED_ITEMS_COUNT
            )
      });
    }
  }, [
    initialData,
    isInitialLoading,
    needToLoadData,
    type,
    model.modelData,
    disabled,
    isFinalLoading,
    initialSelectedColumns,
    settingsModel?.modelValue,
    handleDataChange,
    shouldUseInitialData
  ]);

  const onExclude = useExcludeData({
    filters: model.modelData.config.filters,
    setFilters: model.setFilters
  });

  const onExcludeOthers = useIncludeData({
    filters: model.modelData.config.filters,
    setFilters: model.setFilters
  });

  return {
    ...state,
    includeThumbnail: shouldIncludeThumbnail(state.loadedBreakdowns, modelFieldsMap),
    selectedRows,
    breakdowns: state.loadedBreakdowns,
    selectedColumns,
    data,
    isError,
    isEmpty,
    isEmptyFiltered,
    showPlaceholder,
    isProcessing,
    isLoading: isFinalLoading || isWaiting || !prevDataRef?.current,
    settingsModel,
    isDataSyncCompleted,
    dataSyncPercentage,
    onExclude,
    onExcludeOthers
  };
};
