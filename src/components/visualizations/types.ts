import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import {
  AdBreakdownModel,
  AdBreakdownSpecsColumn,
  AdBreakdownSpecsVisualization
} from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ChartType } from '#/src/types/ChartType';
import { UseSelectedColumnsState } from './useSelectedColumnsState';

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
};

export const EMPTY_DATA: AdBreakdownResult['result'] = [];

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
  publicMode: boolean;
  disabled?: boolean;
}
