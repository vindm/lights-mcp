import { useCallback, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { getLimitedVisualizationConfigColumns } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns';
import { AdBreakdownChartSettingsModel } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import {
  AdBreakdownModel,
  AdBreakdownSpecsColumn,
  AdBreakdownSpecsVisualization,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { filterVisualizationDataBySelectedRows } from '#/src/components/visualizations/useVisualizationData/filterVisualizationDataBySelectedRows';
import { buildDataAxisKey } from '#/src/components/visualizations/utils';

export type VisualizationState = {
  data: AdBreakdownResult['result'];
  keys: string[];
  measurements: string[];
  loadedBreakdowns: Breakdown[] | null;
  includeThumbnail: boolean;
  selectedRows?: string[];
  visualization?: AdBreakdownSpecsVisualization;
  selectedColumns?: AdBreakdownSpecsColumn['propertyName'][];
  xAxisColumns?: AdBreakdownSpecsColumn['propertyName'][];
  yAxisColumns?: AdBreakdownSpecsColumn['propertyName'][];
  seriesAxisColumns?: AdBreakdownSpecsColumn['propertyName'][];
  settingsModel: AdBreakdownChartSettingsModel;
  adsAccountIds?: AdsAccount['id'][];
  isDataSyncCompleted: boolean;
  dataSyncPercentage: number;
};

export const EMPTY_DATA: AdBreakdownResult['result'] = [];

export const useDataHandler = (props) => {
  const {
    type,
    model,
    disabled,
    isLoading,
    needToLoadData,
    onDataChange,
    onSelectedDataChange,
    onStateChange
  } = props;

  const [isProcessing, setIsProcessing] = useState<boolean>(!disabled);

  const handleDataChange = useCallback(
    (data: AdBreakdownResult) => {
      setIsProcessing(!disabled);

      if (data?.result && !isLoading) {
        const state = getState(model, type);
        const selectedData = filterVisualizationDataBySelectedRows(data, state);

        if (!state.selectedRows && state.loadedBreakdowns) {
          state.selectedRows = Array.from(
            new Set(selectedData.map((item) => buildDataAxisKey(item, state.loadedBreakdowns)))
          );
        }

        onDataChange?.(data);
        onStateChange(state);
        onSelectedDataChange(selectedData);

        setIsProcessing(false);
      }
    },
    [
      model,
      type,
      disabled,
      isLoading,
      needToLoadData,
      onSelectedDataChange,
      onDataChange,
      onStateChange
    ]
  );

  return {
    handleDataChange,
    isProcessing
  };
};

// intermediate state
export const getState = (model: AdBreakdownModel, type: ChartType) => {
  const state = {} as VisualizationState;

  const { includeThumbnail, modelData } = model;

  state.includeThumbnail = includeThumbnail;

  state.adsAccountIds = modelData.config.adsAccountIds;
  state.loadedBreakdowns = modelData.config.breakdowns;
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
