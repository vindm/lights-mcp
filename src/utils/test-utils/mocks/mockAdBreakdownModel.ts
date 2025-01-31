import { AdBreakdownModel, AdBreakdownModelSetters } from '#/src/types/AdBreakdownModel';
import { mockAdAccountsData } from './mockAdAccountsData';
import { mockInitiatedAdBreakdownSpecs } from './mockAdBreakdownSpecs';

export const mockAdBreakdownModelWithoutSetters: Omit<
  AdBreakdownModel,
  keyof AdBreakdownModelSetters
> = {
  id: 'e057108b-52c2-44c5-82c9-0159942878e8',
  tableConfigHash: 273656299,
  tableConfigHashWithoutPageNumber: 493890405,
  visualizationConfigHash: 2989802281,
  visualizationConfigHashWithoutSelectedRows: 3744810560,
  adsAccount: mockAdAccountsData[0],
  modelData: mockInitiatedAdBreakdownSpecs,
  includeThumbnail: true
};

export const mockAdBreakdownSetters: AdBreakdownModelSetters = {
  setChartType: () => null,
  setAdsAccountId: () => null,
  setDateRange: () => null,
  setBreakdown: () => null,
  setSorting: () => null,
  setFilters: () => null,
  setPagination: () => null,
  setSelectedRows: () => null,
  setColumns: () => null,
  setLayout: () => null,
  setVisualization: () => null,
  setVisualizationConfig: () => null,
  setVisualizationColumns: () => null
};
