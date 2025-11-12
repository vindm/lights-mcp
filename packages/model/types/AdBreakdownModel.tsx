import { CalendarDate } from '@internationalized/date';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import {
  ContentItem,
  ContentItemPublicKey,
  ContentItemType
} from '#/packages/content-item/types/ContentItem';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { MetricPreset } from '#/packages/metrics-presets/types';
import { AxisConfig } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { COMPARE_RANGE_TYPE, TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import type { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import {
  LOGICAL_OPERATOR,
  NUMERIC_COMPARISON,
  STRING_COMPARISON
} from '#/src/components/filters/filter/enums';
import { ChartType } from './ChartType';
import { CUSTOM_LAST_UNIT } from './CustomLastUnitType';

export interface InitialAdBreakdownSpecsConfig {
  adsAccountIds: string;
}

interface AdBreakdownSpecsConfig {
  workspaceId?: string;
  adsAccountIds?: string[];
  breakdowns: Breakdown[];
  period: AdBreakdownSpecsPeriod | null;
  timeRangeType: TIME_RANGE_TYPE;
  comparePeriod: AdBreakdownSpecsPeriod | null | undefined;
  compareTo?: COMPARE_RANGE_TYPE | null;
  breakdown: Breakdown | null | undefined;
  sort: AdBreakdownSpecsSort[] | null;
  filters: AdBreakdownSpecsFilter[];
  dynamicFilters?: AdBreakdownSpecsFilter[];
  selectedVisualization: ChartType;
  selectedRows?: AdBreakdownSpecsColumn['propertyName'][];
  convertToCurrency?: string;
  metricPreset: MetricPreset['id'] | null;
  metricPresetMetrics?: MetricPreset['metrics'];
  customSince?: { start: string };
  customLast?: { n: number; unit: CUSTOM_LAST_UNIT };
  activeTab: number;
}

export interface AdBreakdownSpecs {
  pagination?: Pagination;
  layout: {
    mode: AdBreakdownSpecsLayoutMode;
    chartSize: number;
  };
  config: AdBreakdownSpecsConfig;
  columns: AdBreakdownSpecsColumn[];
  forceCrossplatform: boolean;
  segments?: AdBreakdownSpecsSegment[];
  visualization?: AdBreakdownSpecsVisualization;
  visualizations: Partial<Record<ChartType | 'common', AdBreakdownSpecsVisualization>> | null;
}

export enum AdBreakdownSpecsLayoutMode {
  FULL = 'ALL',
  CHART = 'CHART',
  TABLE = 'TABLE'
}

export interface AdBreakdownSpecsSegment {
  icon: string;
  name: string;
  filters: AdBreakdownSpecsFilter[];
  launchDateWithin?: AdBreakdownSpecsSegmentLaunchDateWithin;
}

export interface AdBreakdownSpecsSegmentLaunchDateWithin {
  n: number;
  unit: CUSTOM_LAST_UNIT;
}

export interface DynamicAdBreakdownSpecs {
  fields: AdBreakdownSpecsColumn[];
  config: {
    breakdowns?: Breakdown[] | null;
    adsAccountIds?: AdsAccount['id'] | AdsAccount['id'][];
    pageNumber?: number;
    pageSize?: number;
    dateRange: AdBreakdownSpecsPeriod | null;
    timeRangeType?: TIME_RANGE_TYPE;
    filters: AdBreakdownSpecsFilter[];
    sort: AdBreakdownSpecsSort[];
    currentDate: string;
    convertToCurrency?: string;
    metricPreset?: MetricPreset['id'] | null;
    customSince?: { start: string };
    customLast?: { n: number; unit: CUSTOM_LAST_UNIT };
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
  operator: LOGICAL_OPERATOR;
  conditions: AdBreakdownSpecsFilterCondition[];
}

export interface AdBreakdownSpecsFilterCondition {
  propertyName: string;
  value: (string | number)[];
  operator: STRING_COMPARISON | NUMERIC_COMPARISON;
}

export interface AdBreakdownSpecsColumn {
  name: string | null;
  aggregationType: string | null;
  propertyName: string;
  timeBucket?: TimeBucket | null;
  axisAssignment?: AxisAssignment;
  fromTableColumns?: boolean;
  customBreakdown?: CustomDimension['expressions'] | null;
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
  adsAccounts?: AdsAccount[];
  isProcessing?: boolean;
  modelData: AdBreakdownSpecs;
  includeThumbnail: boolean;
  undo: () => void;
  undoAvailable: boolean;
  tableConfigHash: number;
  tableConfigHashWithoutPageNumber: number;
  visualizationConfigHash: number;
  resetModelValue: (initialModelData: Partial<AdBreakdownSpecs> | undefined | null) => void;
  reportType?: ContentItemType;
}

export interface AdBreakdownModelSetters {
  setChartType(chartType: ChartType): void;

  setAdsAccountId(accountIds: string[]): void;

  setDateRange(
    period: AdBreakdownSpecsPeriod | null,
    timeRangeType: TIME_RANGE_TYPE | null,
    timeBucket?: TimeBucket | null,
    compare?: {
      period?: AdBreakdownSpecsPeriod | null;
      timeRangeType?: COMPARE_RANGE_TYPE | null;
    },
    customLast?: { n: number; unit: CUSTOM_LAST_UNIT },
    customSince?: { start: CalendarDate }
  ): void;

  setTimeBucket(timeBucket: TimeBucket | null): void;

  setBreakdown(
    breakdown: string | Breakdown | (Breakdown | Partial<CustomDimension>)[],
    opts?: {
      allowedColumns?: AdBreakdownSpecsColumn['propertyName'][];
      modelFieldsMap?: ModelFieldsMap;
    }
  ): void;

  setSorting(sort: AdBreakdownSpecsSort[]): void;

  setLayout(layout: {
    mode: AdBreakdownSpecsLayoutMode;
    layoutMode: AdBreakdownSpecsLayoutMode;
    chartSize: number;
  }): void;

  setFilters(filters: AdBreakdownSpecsFilter[]): void;

  setPagination(pagination: Pagination | ((pagintion: Pagination) => Pagination)): void;

  setSelectedRows(items: string[]): void;

  setColumns(columns: AdBreakdownSpecsColumn[]): void;

  setTableColumns(columns: AdBreakdownSpecsColumn[]): void;

  addTableColumns(propertyNames: string[]): void;

  removeTableColumns(propertyNames: string[]): void;

  setVisualization(visualizations: AdBreakdownSpecsVisualization, viz: ChartType): void;

  setVisualizationConfig(config: AdBreakdownSpecsVisualization['config'], viz?: ChartType): void;

  setVisualizationColumns(
    columns:
      | (AdBreakdownSpecsColumn | string)[]
      | ((columns: (AdBreakdownSpecsColumn | string)[]) => (AdBreakdownSpecsColumn | string)[]),
    axis: AxisAssignment,
    viz?: ChartType
  ): void;

  setVisualizationYColumns(propertyNames: string[]): void;

  setConvertToCurrency(convertToCurrency: string): void;

  setMetricPreset(metricPreset: MetricPreset): void;

  setCategorizationSegments(segments: AdBreakdownSpecsSegment[]): void;

  setActiveTab(tab: number): void;

  revertToState(previousState: AdBreakdownSpecs): void;
}
