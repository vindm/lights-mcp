import { OnChangeFn, SortingState } from '@tanstack/table-core';
import { RefObject } from 'react';
import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { PaginationMeta } from '#/src/components/visualizations/AdBreakdownTable/pagination/usePaginationMetaQuery';
import { TableSummary } from '#/src/components/visualizations/AdBreakdownTable/summary/calcSummary';
import { TablePaginationState } from '#/src/components/visualizations/AdBreakdownTable/useTablePagination';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { VisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { AdsAccount } from '#/src/types/AdsAccount';
import { ChartType } from '#/src/types/ChartType';

export interface TableProps {
  id: string;
  adsAccount: AdsAccount;
  scrollToRef: RefObject<HTMLDivElement>;
  summary: TableSummary | null;
  width: number;
  columns: any[];
  modelColumns: AdBreakdownSpecs['columns'];
  pagination: AdBreakdownSpecs['pagination'];
  breakdown: AdBreakdownSpecs['config']['breakdown'];
  selectedRows: AdBreakdownSpecs['config']['selectedRows'];
  selectedColumns: UseSelectedColumnsState[0];
  setSelectedColumns: UseSelectedColumnsState[1];
  selectedVisualization: AdBreakdownSpecs['config']['selectedVisualization'];
  paginationMeta?: PaginationMeta;
  onPaginationChange: OnChangeFn<TablePaginationState>;
  sortConfig: SortingState;
  onSortChange: OnChangeFn<SortingState>;
  disabled?: boolean;
  isLoading: boolean;
  data?: AdBreakdownResult['result'];
  queryResult?: AdBreakdownResult['result'];
  showPlaceholder: boolean;
  showHeaderPlaceholder: boolean;
  measurementOptions?: MetricsDropdownOption[];
  selectedRowsLimit: number;
  selectedColumnsLimit: number;
  setModelColumns: AdBreakdownModel['setColumns'];
  setAxisColumns: AdBreakdownModel['setVisualizationColumns'];
  getAxisColumns: (
    axis: AxisAssignment,
    viz?: ChartType,
    nolimit?: boolean
  ) => AdBreakdownSpecsColumn[];
  setSelectedRows: AdBreakdownModel['setSelectedRows'];
  getAxisFocusedKey?: VisualizationFocusedAxesState['getAxisFocusedKey'];
  setAxisFocusedKey?: VisualizationFocusedAxesState['setAxisFocusedKey'];
  includeThumbnail: boolean;
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
}
