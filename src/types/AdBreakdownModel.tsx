import { VisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { AxisConfig } from '#/src/types/AdBreakdownChartSettingsModel';
import { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';
import { ModelField } from '#/src/types/ModelField';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { AdsAccount } from '#/src/types/Workspace';
import type { Breakdown } from './Breakdown';
import { ChartType } from './ChartType';

export interface AdBreakdownSpecs {
  pagination: Pagination;
  config: {
    workspaceId: string;
    adsAccountId?: string;
    period: AdBreakdownSpecsPeriod | null;
    timeRangeType?: TIME_RANGE_TYPE;
    breakdown: Breakdown;
    sort: AdBreakdownSpecsSort[];
    filters: AdBreakdownSpecsFilter[];
    dynamicFilters?: AdBreakdownSpecsFilter[];
    selectedVisualization: ChartType;
    selectedRows?: AdBreakdownSpecsColumn['propertyName'][] | undefined;
  };
  columns: AdBreakdownSpecsColumn[];
  visualization: AdBreakdownSpecsVisualization;
  visualizations: Record<ChartType, AdBreakdownSpecsVisualization>;
}

export interface DynamicAdBreakdownSpecs {
  fields: AdBreakdownSpecsColumn[];
  config: {
    adsAccountId?: string;
    pageNumber?: number;
    pageSize?: number;
    dateRange: AdBreakdownSpecsPeriod | null;
    timeRangeType?: TIME_RANGE_TYPE;
    filters: AdBreakdownSpecsFilter[];
    sort: AdBreakdownSpecsSort[];
    currentDate: string;
  };
}

export interface AdBreakdownSpecsPeriod {
  end: string;
  start: string;
}

export interface AdBreakdownSpecsSort {
  propertyName: string;
  direction: 'DESC' | 'ASC';
}

export interface AdBreakdownSpecsFilter {
  operator: string;
  conditions: AdBreakdownSpecsFilterCondition[];
}

export interface AdBreakdownSpecsFilterCondition {
  propertyName: string;
  value: string | string[];
  operator: string;
}

export interface AdBreakdownSpecsColumn {
  name: string | null;
  aggregationType: string | null;
  propertyName: string;
  timeBucket?: TimeBucket | null;
  axisAssignment?: AxisAssignment;
  fromTableColumns?: boolean;
}

export enum TimeBucket {
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  MONTHLY = 'MONTHLY'
}

export enum AxisAssignment {
  X = 'X',
  Y = 'Y',
  SERIES = 'SERIES'
}

export type AxisAssignmentGroup = number;

export type Pagination = {
  pageNumber?: number;
  pageSize: number;
};

export interface AdBreakdownSpecsVisualization {
  config: AxisConfig;
  columns: AdBreakdownSpecsColumn[];
}

export interface AdBreakdownModel extends AdBreakdownModelSetters {
  id: ContentItem['id'] | ContentItemPublicKey;
  adsAccount: AdsAccount;
  modelData: AdBreakdownSpecs;
  modelFields?: ModelField[];
  modelFieldsMap?: ModelFieldsMap;
  includeThumbnail(): boolean;
  getAxisColumns(axis: AxisAssignment, viz?: ChartType): AdBreakdownSpecsColumn[];
  compileDynamicResultRequestBody(
    viz: ChartType,
    modelData?: AdBreakdownSpecs
  ): DynamicAdBreakdownSpecs;
  compileModelConfigHash(viz: ChartType, modelData?: AdBreakdownSpecs): number;

  configFiltersHash: number;
  tableConfigHash: number;
  tableConfigHashWithoutPageNumber: number;
  visualizationConfigHash: number;
  visualizationConfigHashWithoutSelectedRows: number;

  focusedAxes: VisualizationFocusedAxesState;
}

export interface AdBreakdownModelSetters {
  setChartType(chartType: ChartType): void;

  setAdsAccountId(accountId: string): void;

  setDateRange(period: AdBreakdownSpecsPeriod | null, timeRangeType?: TIME_RANGE_TYPE): void;

  setBreakdown(breakdown: string): void;

  setSorting(sort: AdBreakdownSpecsSort[]): void;

  setFilters(filters: AdBreakdownSpecsFilter[]): void;

  setPagination(pagination: Pagination | ((pagintion: Pagination) => Pagination)): void;

  setSelectedRows(items: string[]): void;

  setColumns(columns: AdBreakdownSpecsColumn[]): void;

  setVisualization(visualizations: AdBreakdownSpecsVisualization, viz: ChartType): void;

  setVisualizationConfig(config: AdBreakdownSpecsVisualization['config'], viz?: ChartType): void;

  setVisualizationColumns(
    columns: (AdBreakdownSpecsColumn | string)[],
    axis: AxisAssignment,
    viz?: ChartType
  ): void;
}
