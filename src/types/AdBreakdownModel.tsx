import { ChartType } from './ChartType';
import { Breakdown } from './Breakdown';
import { BreakdownSort } from './BreakdownSort';
import { BreakdownFilter } from './BreakdownFilter';

export interface AdBreakdownModelValue {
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

  setMultipleVizMeasurements(vizMeasurements: Record<string, string[]>): void;

  setVizAttributes(viz: string, attributes: string[]): void;

  setVisualizedItems(items: string[]): void;

  includeThumbnail(): boolean;

  compileForViz(viz: ChartType): any;

  postProcessing?(result: any[]): any[];
}
