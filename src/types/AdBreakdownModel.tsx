import { ChartType } from './ChartType';
import { Breakdown } from './Breakdown';
import { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';

export interface AdBreakdownSpecs {
  config: {
    workspaceId: string;
    adsAccountId?: string;
    period?: AdBreakdownSpecsPeriod;
    breakdown: Breakdown;
    sort: AdBreakdownSpecsSort[];
    filters: AdBreakdownSpecsFilter[];
    selectedVisualization: ChartType;
    selectedRows?: AdBreakdownSpecsColumn['propertyName'][] | undefined;
  };
  columns: AdBreakdownSpecsColumn[];
  visualizations: Record<ChartType, AdBreakdownSpecsVisualization>;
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
  value: string;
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

export interface AdBreakdownSpecsVisualization {
  config: Record<string, any>;
  columns: AdBreakdownSpecsColumn[];
}

export interface AdBreakdownModel extends AdBreakdownModelSetters {
  id: ContentItem['id'] | ContentItemPublicKey;
  modelData: AdBreakdownSpecs;
  includeThumbnail(): boolean;
  getAxisColumns(axis: AxisAssignment, viz?: ChartType): AdBreakdownSpecsColumn[];
}

export interface AdBreakdownModelSetters {
  setChartType(chartType: ChartType): void;

  setAdsAccountId(accountId: string): void;

  setPeriod(period: AdBreakdownSpecsPeriod): void;

  setBreakdown(breakdown: string): void;

  setSorting(sort: AdBreakdownSpecsSort[]): void;

  setFilters(filters: AdBreakdownSpecsFilter[]): void;

  setSelectedRows(items: string[]): void;

  setColumns(columns: AdBreakdownSpecsColumn[]): void;

  setVisualizations(visualizations: AdBreakdownSpecsVisualization, viz: ChartType): void;

  setAxisColumns(
    columns: (AdBreakdownSpecsColumn | string)[],
    axis: AxisAssignment,
    viz?: ChartType
  ): void;
}
