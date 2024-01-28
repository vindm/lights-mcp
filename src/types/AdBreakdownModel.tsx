import { ChartType } from './ChartType';
import { Breakdown } from './Breakdown';
import { BreakdownSort } from './BreakdownSort';
import { BreakdownFilter } from './BreakdownFilter';

export interface AdBreakdownStats {
  config: {
    workspaceId: string;
    adsAccountId?: string;
    period?: {
      end: string;
      start: string;
    };
    breakdown: Breakdown;
    sort: {
      propertyName: string;
      direction: 'DESC' | 'ASC';
    }[];
    filters: {
      operator: string;
      conditions: { propertyName: string; value: string; operator: string }[];
    }[];
    selectedVisualization: ChartType;
    selectedRows?: string[];
  };
  columns: {
    propertyName: string;
  }[];
  visualizations: Record<ChartType, AdBreakdownStatsVisualization>;
}

export interface AdBreakdownStatsColumn {
  propertyName: string;
  timeBucket?: TimeBucket;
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
  modelData: AdBreakdownModelValue;

  setChartType(chartType: ChartType): void;

  setAdsAccountId(accountId: string): void;

  setPeriod(period: any): void;

  setBreakdown(breakdown: string): void;

  setSorting(sort: BreakdownSort[]): void;

  setFilters(filters: BreakdownFilter[]): void;

  setMeasurements(measurements: any[]): void;

  setVizMeasurements(viz: string, attributes: string[]): void;

  setColumns(columns: { propertyName: string }[]): void;

  setVizAttributes(viz: string, attributes: string[]): void;

  setSelectedRows(items: string[]): void;

  includeThumbnail(): boolean;

  compileForViz(viz: ChartType): any;

  postProcessing?(result: any[]): any[];
}
