import { ChartType } from './ChartType';
import { Breakdown } from './Breakdown';
import { BreakdownSort } from './BreakdownSort';
import { BreakdownFilter } from './BreakdownFilter';

export interface AdBreakdownStats {
  config: {
    workspaceId: string;
    adsAccountId?: string;
    period?: AdBreakdownStatsPeriod;
    breakdown: Breakdown;
    sort: AdBreakdownStatsSort[];
    filters: AdBreakdownStatsFilter[];
    selectedVisualization: ChartType;
    selectedRows?: string[];
  };
  columns: AdBreakdownStatsColumn[];
  visualizations: Record<ChartType, AdBreakdownStatsVisualization>;
}

export interface AdBreakdownStatsPeriod {
  end: string;
  start: string;
}

export interface AdBreakdownStatsSort {
  propertyName: string;
  direction: 'DESC' | 'ASC';
}

export interface AdBreakdownStatsFilter {
  operator: string;
  conditions: AdBreakdownStatsFilterCondition[];
}

export interface AdBreakdownStatsFilterCondition {
  propertyName: string;
  value: string;
  operator: string;
}

export interface AdBreakdownStatsColumn {
  propertyName: string;
  timeBucket?: TimeBucket | null;
  axisAssignment?: AxisAssignment;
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

export interface AdBreakdownStatsVisualization {
  config: Record<string, any>;
  columns: AdBreakdownStatsColumn[];
}

export interface AdBreakdownModelValue extends AdBreakdownStats {
  workspaceId: string;
  adsAccountId?: string;
  selectedChartType: ChartType;
  period: any;
  breakdown: Breakdown;
  sort: BreakdownSort[];
  filters: BreakdownFilter[];
  measurements: any;
  vizMeasurements: {
    [key: string]: string[];
  };
  vizAttributes: {
    [key: string]: string[];
  };

  visualizedItems?: string[];
}

export interface AdBreakdownModel {
  id: string;
  updatedAt: number;
  modelData: AdBreakdownModelValue;

  setChartType(chartType: ChartType): void;

  setAdsAccountId(accountId: string): void;

  setPeriod(period: AdBreakdownStatsPeriod): void;

  setBreakdown(breakdown: string): void;

  setSorting(sort: AdBreakdownStatsSort[]): void;

  setFilters(filters: AdBreakdownStatsFilter[]): void;

  setSelectedRows(items: string[]): void;

  setColumns(columns: AdBreakdownStatsColumn[]): void;
  setVisualizations(viz: ChartType, visualizations: AdBreakdownStatsVisualization): void;

  includeThumbnail(): boolean;

  setMeasurements(measurements: any[]): void;

  setVizMeasurements(viz: string, attributes: string[]): void;

  setVizAttributes(viz: string, attributes: string[]): void;

  compileForViz(viz: ChartType): any;

  postProcessing?(result: any[]): any[];
}
