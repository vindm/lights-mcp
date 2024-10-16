import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { useSettingsModel } from '#/src/components/visualizations/useSettingsModel';
import {
  EMPTY_DATA,
  VisualizationState,
  getState,
  useDataHandler
} from '#/src/components/visualizations/useVisualizationData/useDataHandler';
import { useNeedToLoadData } from '#/src/components/visualizations/useVisualizationData/useNeedToLoadData';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ChartType } from '#/src/types/ChartType';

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
  disableLoaderWithoutTable?: boolean;
}

export const useVisualizationData = (props: IUseVisualizationDataProps) => {
  const {
    model,
    type = model.modelData.config.selectedVisualization,
    publicMode,
    enabled = true,
    disabled = false,
    data: initialData,
    isDataLoading: isInitialLoading = !enabled && !initialData,
    selectedColumns: initialSelectedColumns,
    disableLoaderWithoutTable
  } = props;

  const [state, setState] = useState<VisualizationState>(() => getState(model, type));
  const [data, setData] = useState<AdBreakdownResult['result']>(EMPTY_DATA);
  const [selectedColumns, setSelectedColumns] = useState(initialSelectedColumns);

  const { modelFieldsMap, isLoading } = useModelFieldsByAdsAccountIds(state.adsAccountIds);

  const prevDataRef = useRef<AdBreakdownResult | undefined>(initialData);

  const needToLoadData = useNeedToLoadData({
    initialData,
    state,
    model
  });

  const requestEnabled = Boolean(
    !isLoading && !model.isProcessing && enabled && needToLoadData && modelFieldsMap
  );

  const {
    data: loadedData,
    isLoading: isDataLoading,
    isError,
    isWaiting
  } = useAdBreakdownResultQuery(model, type, {
    enabled: requestEnabled,
    refetchInterval: !prevDataRef.current || prevDataRef.current.completed ? undefined : 10000,
    public: publicMode
  });

  const finalData = loadedData || initialData;

  const isDataSyncCompleted = finalData?.completed ?? true;
  const dataSyncPercentage = finalData?.percentage ?? (isDataSyncCompleted ? 1 : 0);

  const isFinalLoading = requestEnabled ? isDataLoading : isInitialLoading;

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
    onStateChange: useCallback((state: VisualizationState) => {
      setState(state);
    }, [])
  });

  const isEmpty = !prevDataRef?.current?.result?.length;
  const isEmptyFiltered = isEmpty && model.modelData.config.filters?.length > 0;
  const showPlaceholder =
    (isProcessing || isFinalLoading || (!state.selectedRows?.length && needToLoadData)) && isEmpty;

  useEffect(() => {
    if (loadedData && needToLoadData) {
      handleDataChange(loadedData);
    }
  }, [loadedData, needToLoadData, type, disabled, isFinalLoading, initialSelectedColumns]);

  useEffect(() => {
    if (initialData && !needToLoadData && model.modelData.config.selectedRows) {
      handleDataChange(initialData);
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
    breakdown: state.loadedBreakdown,
    selectedColumns,
    data,
    isError,
    isEmpty,
    isEmptyFiltered,
    showPlaceholder,
    isProcessing: isProcessing,
    isLoading:
      isFinalLoading ||
      isWaiting ||
      (disableLoaderWithoutTable ? false : !model.modelData.config.selectedRows),
    settingsModel,
    isDataSyncCompleted,
    dataSyncPercentage
  };
};
