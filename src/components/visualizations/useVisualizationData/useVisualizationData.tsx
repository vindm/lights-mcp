import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { useSettingsModel } from '#/src/components/visualizations/useSettingsModel';
import {
  EMPTY_DATA,
  VisualizationState,
  getState,
  useDataHandler
} from '#/src/components/visualizations/useVisualizationData/useDataHandler';
import { useDataWithComparison } from '#/src/components/visualizations/useVisualizationData/useDataWithComparison';
import { useNeedToLoadData } from '#/src/components/visualizations/useVisualizationData/useNeedToLoadData';
import { DEFAULT_SELECTED_ITEMS_COUNT } from '#/src/components/visualizations/utils';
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
    selectedColumns: initialSelectedColumns
  } = props;

  const [state, setState] = useState<VisualizationState>(() => getState(model, type));
  const [data, setData] = useState<AdBreakdownResult['result']>(EMPTY_DATA);
  const [selectedColumns, setSelectedColumns] = useState(initialSelectedColumns);

  const { modelFieldsMap, isLoading } = useModelFieldsByAdsAccountIds(state.adsAccountIds);

  const prevDataRef = useRef<AdBreakdownResult | undefined>(
    initialData
      ? { ...initialData, result: initialData.result.slice(0, DEFAULT_SELECTED_ITEMS_COUNT) }
      : undefined
  );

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

  const { data: loadedDataWithCompare, isLoading: isComparisonLoading } = useDataWithComparison({
    model,
    type,
    data: loadedData,
    isPublic: publicMode
  });

  const finalData = (loadedData && loadedDataWithCompare) || initialData;

  const isDataSyncCompleted = finalData?.completed ?? true;
  const dataSyncPercentage = finalData?.percentage ?? (isDataSyncCompleted ? 1 : 0);

  const isFinalLoading = requestEnabled ? isDataLoading || isComparisonLoading : isInitialLoading;

  const selectedRows = useMemo(
    () => Array.from(new Set(finalData?.result?.map((item) => item[state.loadedBreakdown]))),
    [finalData, state.loadedBreakdown]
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
    onStateChange: useCallback((state: VisualizationState) => {
      setState(state);
    }, [])
  });

  const isEmpty = !prevDataRef?.current?.result?.length;
  const isEmptyFiltered = isEmpty && model.modelData.config.filters?.length > 0;
  const showPlaceholder = (isProcessing || isFinalLoading) && isEmpty;

  useEffect(() => {
    if (loadedDataWithCompare && needToLoadData) {
      handleDataChange(loadedDataWithCompare);
    }
  }, [
    loadedDataWithCompare,
    needToLoadData,
    type,
    disabled,
    isFinalLoading,
    initialSelectedColumns
  ]);

  useEffect(() => {
    if (initialData && !needToLoadData) {
      handleDataChange({
        ...initialData,
        result: initialData.result.slice(0, DEFAULT_SELECTED_ITEMS_COUNT)
      });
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

  const onExclude = (key, value) => {
    const filter = model.modelData.config.filters.find(
      (f) =>
        f.operator === LOGICAL_OPERATOR.AND &&
        f.conditions[0].propertyName === key &&
        f.conditions[0].operator === STRING_COMPARISON.NOT_IN
    );

    model.setFilters([
      ...model.modelData.config.filters.filter((f) => f !== filter),
      filter
        ? {
            ...filter,
            conditions: [{ ...filter.conditions[0], value: [...filter.conditions[0].value, value] }]
          }
        : {
            operator: LOGICAL_OPERATOR.AND,
            conditions: [
              {
                propertyName: key,
                operator: STRING_COMPARISON.NOT_IN,
                value: [value]
              }
            ]
          }
    ]);
  };

  return {
    ...state,
    selectedRows,
    breakdown: state.loadedBreakdown,
    selectedColumns,
    data,
    isError,
    isEmpty,
    isEmptyFiltered,
    showPlaceholder,
    isProcessing,
    isLoading: isFinalLoading || isWaiting,
    settingsModel,
    isDataSyncCompleted,
    dataSyncPercentage,
    onExclude
  };
};
