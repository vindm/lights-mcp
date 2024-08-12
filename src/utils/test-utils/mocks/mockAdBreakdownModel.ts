import { AdBreakdownModel, AdBreakdownModelSetters } from '#/src/types/AdBreakdownModel';
import { mockAdAccountsData } from './mockAdAccountsData';
import { mockAdBreakdownSpecs } from './mockAdBreakdownSpecs';

export const mockAdBreakdownModelWithoutSetters: Omit<
  AdBreakdownModel,
  keyof AdBreakdownModelSetters
> = {
  id: 'e057108b-52c2-44c5-82c9-0159942878e8',
  tableConfigHash: 273656299,
  tableConfigHashWithoutPageNumber: 493890405,
  visualizationConfigHash: 2989802281,
  visualizationConfigHashWithoutSelectedRows: 3744810560,
  // TODO: Make this non-array
  adsAccount: mockAdAccountsData[0],
  modelData: mockAdBreakdownSpecs,
  includeThumbnail: true
};

export const mockAdBreakdownSetters: AdBreakdownModelSetters = {
  setChartType: jest.fn(),
  setAdsAccountId: jest.fn(),
  setDateRange: jest.fn(),
  setBreakdown: jest.fn(),
  setSorting: jest.fn(),
  setFilters: jest.fn(),
  setPagination: jest.fn(),
  setSelectedRows: jest.fn(),
  setColumns: jest.fn(),
  setVisualization: jest.fn(),
  setVisualizationConfig: jest.fn(),
  setVisualizationColumns: jest.fn()
};
