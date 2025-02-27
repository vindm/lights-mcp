import { CalendarDate } from '@internationalized/date';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ContentItem, ContentItemPublicKey } from '#/packages/content-item/types/ContentItem';
import {
  LOGICAL_OPERATOR,
  NUMERIC_COMPARISON,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import { AxisConfig } from '#/src/types/AdBreakdownChartSettingsModel';
import { COMPARE_RANGE_TYPE, TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { ChartType } from './ChartType';
import { CUSTOM_LAST_UNIT } from './CustomLastUnitType';
import type { Breakdown } from '../../packages/model-field/types/Breakdown';

export interface InitialAdBreakdownSpecsConfig {
  adsAccountIds: string;
}

interface AdBreakdownSpecsConfig {
  workspaceId?: string;
  period: AdBreakdownSpecsPeriod | null;
  timeRangeType: TIME_RANGE_TYPE;
  comparePeriod: AdBreakdownSpecsPeriod | null;
  compareTo?: COMPARE_RANGE_TYPE | null;
  breakdown: Breakdown | null;
  breakdowns: Breakdown[];
  sort: AdBreakdownSpecsSort[] | null;
  filters: AdBreakdownSpecsFilter[];
  selectedVisualization: ChartType;
  adsAccountIds?: string[];
  dynamicFilters?: AdBreakdownSpecsFilter[];
  selectedRows?: AdBreakdownSpecsColumn['propertyName'][];
  pageSize?: number;
  convertToCurrency?: string;
  customSince?: { start: string };
  customLast?: { n: number; unit: CUSTOM_LAST_UNIT };
}

export interface AdBreakdownSpecs {
  pagination?: Pagination;
  layout: {
    mode: AdBreakdownSpecsLayoutMode;
    chartSize: number;
  };
  config: AdBreakdownSpecsConfig;
  columns: AdBreakdownSpecsColumn[];
  visualization?: AdBreakdownSpecsVisualization;
  visualizations: Partial<Record<ChartType | 'common', AdBreakdownSpecsVisualization>> | null;
}

export enum AdBreakdownSpecsLayoutMode {
  FULL = 'ALL',
  CHART = 'CHART',
  TABLE = 'TABLE'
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
  value: string | string[];
  operator: STRING_COMPARISON | NUMERIC_COMPARISON;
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
  adsAccounts?: AdsAccount[];
  isProcessing?: boolean;
  modelData: AdBreakdownSpecs;
  includeThumbnail: boolean;
  // getAxisColumns(axis: AxisAssignment, viz?: ChartType): AdBreakdownSpecsColumn[];

  tableConfigHash: number;
  tableConfigHashWithoutPageNumber: number;
  visualizationConfigHash: number;
  visualizationConfigHashWithoutSelectedRows: number;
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

  setBreakdown(
    breakdown: string | Breakdown | Breakdown[],
    opts?: { allowedColumns?: AdBreakdownSpecsColumn['propertyName'][] }
  ): void;

  setSorting(sort: AdBreakdownSpecsSort[]): void;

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

  revertToState(previousState: AdBreakdownSpecs): void;
}
