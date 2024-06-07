import { Dispatch, SetStateAction, useCallback, useEffect, useRef, useState } from 'react';
import { MenuKey, objectHash } from '#/packages/ui';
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
import type { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { AdsAccount } from '#/src/types/Workspace';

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
  focusedAxes: VisualizationFocusedAxesState;
  adsAccount?: AdsAccount;
  modelFieldsMap?: ModelFieldsMap;
};

const getState = (model: AdBreakdownModel, type: ChartType) => {
  const state = {} as VisualizationState;

  state.selectedRows = model.modelData.config.selectedRows || undefined;
  state.loadedBreakdown = model.modelData.config.breakdown;
  state.includeThumbnail = model.includeThumbnail;
  state.adsAccount = model.adsAccount;
  state.modelFieldsMap = model.modelFieldsMap;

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
  setSelectedColumns: Dispatch<
    SetStateAction<AdBreakdownSpecsColumn['propertyName'][] | undefined>
  >;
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
    refetchInterval: !prevData.current || prevData.current.completed ? 60000 : 10000,
    public: disabled
  });

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [state, setState] = useState<VisualizationState>(getState(model, type));

  const isEmpty = !prevData?.current?.result?.length;
  const isEmptyFiltered = isEmpty && model.modelData.config.filters?.length > 0;
  const showPlaceholder = (isLoading || isDataLoading || !state.selectedRows?.length) && isEmpty;

  const [selectedColumns, setSelectedColumns] = useState(state.yAxisColumns);

  const settingsModel = useChartSettingsModel({
    selectedVisualization: type,
    visualization: state.visualization,
    setVisualizationConfig: model.setVisualizationConfig,
    modelFields: model.modelFields
  });

  useEffect(() => {
    if (
      [...(state.yAxisColumns || [])].sort().join('_') !==
      [...(selectedColumns || [])].sort().join('_')
    ) {
      model.setVisualizationColumns(
        selectedColumns as AdBreakdownSpecsColumn['propertyName'][],
        AxisAssignment.Y
      );
    }
  }, [selectedColumns]);

  useEffect(() => {
    if (
      [...(state.yAxisColumns || [])].sort().join('_') !==
      [...(selectedColumns || [])].sort().join('_')
    ) {
      setSelectedColumns(state.yAxisColumns);
    }
  }, [state.yAxisColumns]);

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
