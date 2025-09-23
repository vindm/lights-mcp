'use client';
import React, { useCallback, useMemo } from 'react';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { ContentItemType } from '#/packages/content-item/types';
import {
  VisualizationFocusedAxesState,
  VisualizationFocusedSource
} from '#/packages/model/hooks/AdBreakdownModel/visualization/useVisualizationFocusedAxesState';
import { AdBreakdownModel, AxisAssignment } from '#/packages/model/types/AdBreakdownModel';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { AdBreakdownTableContext } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTableContext';
import { useTableColumns } from '#/src/components/visualizations/AdBreakdownTable/useTableColumns';
import { useTableComparison } from '#/src/components/visualizations/AdBreakdownTable/useTableComparison';
import { useTableDataFields } from '#/src/components/visualizations/AdBreakdownTable/useTableDataFields';
import { useTablePagination } from '#/src/components/visualizations/AdBreakdownTable/useTablePagination';
import { useExcludeData } from '#/src/components/visualizations/useExcludeData';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { Table } from './Table';
import { useTableSort } from './useTableSort';
import { useTableSummary } from './useTableSummary';
import { getPlaceholderData } from './utils';
import { usePageMainSize } from '../../Page/PageLayout/usePageMainSize';
import { useIncludeData } from '../useIncludeData';
import { DEFAULT_SELECTED_ITEMS_COUNT, buildDataAxisKey } from '../utils';

export interface AdBreakdownTableProps {
  id: string;
  type: ContentItemType;
  disabled?: boolean;
  model: AdBreakdownModel;
  data?: AdBreakdownResult;
  isError: boolean;
  isLoading: boolean;
  selectedRowsLimit: number;
  selectedColumnsLimit: number;
  width?: number;
  countAdId?: number;
  selectedColumns?: UseSelectedColumnsState[0];
  setSelectedColumns?: UseSelectedColumnsState[1];
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
  excludeData?: (key: string, value: any) => void;
  isExport?: boolean;
  focusedKey?: string;
  setFocusedKey?: (item: any) => void;
  focusedAxes?: VisualizationFocusedAxesState;
  disableUI?: boolean;
  isWidget?: boolean;
}

export const AdBreakdownTable: React.FC<AdBreakdownTableProps> = (props) => {
  const {
    id,
    type,
    model,
    data,
    isError,
    isLoading,
    selectedColumnsLimit,
    countAdId = DEFAULT_SELECTED_ITEMS_COUNT,
    width: initialWidth,
    focusedAxes,
    disabled,
    openData,
    openMedia,
    selectedColumns,
    setSelectedColumns,
    isExport,
    disableUI,
    isWidget
  } = props;
  const { width: pageMainWidth } = usePageMainSize();
  const width = initialWidth || pageMainWidth;

  const { modelData, adsAccounts } = model;

  const modelColumns = modelData.columns;
  const setModelColumns = model.setColumns;
  const setBreakdown = model.setBreakdown;
  const pagination = modelData.pagination;
  const adsAccountIds = modelData.config.adsAccountIds;
  const breakdowns = modelData.config.breakdowns;
  const currency = modelData.config.convertToCurrency ?? adsAccounts?.[0]?.currency;

  const metricPreset = modelData.config.metricPreset;
  const setMetricPreset = model.setMetricPreset;

  const { isLoading: isModelFieldsLoading } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const isImporting = !isLoading && !isError && !data?.completed;
  const showPlaceholder = isModelFieldsLoading || isLoading || isImporting;

  const showHeaderPlaceholder = isModelFieldsLoading || isImporting || (isLoading && !data?.result);

  const focusedExternally = focusedAxes?.focusedAxisSource !== VisualizationFocusedSource.TABLE;
  const focusedKey = focusedAxes?.focusedSeriesAxisKey;
  const setFocusedKey = useCallback(
    (datum) => {
      focusedAxes?.setAxisFocusedKey?.(AxisAssignment.SERIES, buildDataAxisKey(datum, breakdowns), {
        source: VisualizationFocusedSource.TABLE
      });
    },
    [breakdowns, focusedAxes]
  );

  const { compareMetrics, setCompareMetrics, withCompare } = useTableComparison({ model });

  const dataFields = useTableDataFields({ model });

  const columns = useTableColumns({
    width,
    model,
    dataFields,
    isExport,
    data,
    isError,
    isLoading,
    selectedColumns,
    selectedColumnsLimit,
    setSelectedColumns,
    focusedKey,
    setFocusedKey,
    withCompare,
    compareMetrics,
    setCompareMetrics
  });

  const { sortConfig, handleSortChange } = useTableSort({ model, breakdowns });

  const { scrollToRef, paginationMeta, handlePaginationChange } = useTablePagination({
    model,
    isPublic: disabled,
    enabled: Boolean(data?.result?.length && !model.isProcessing),
    type
  });

  const summary = useTableSummary({
    model,
    enabled: Boolean(!withCompare && data?.result?.length && !model.isProcessing),
    dataFields: dataFields,
    queryResult: data?.result,
    isPublic: disabled
  });

  const placeholderData = useMemo(
    () => getPlaceholderData(dataFields, countAdId),
    [dataFields, countAdId]
  );

  const finalData = useMemo(
    () => (showPlaceholder ? placeholderData : data?.result),
    [data?.result, placeholderData, showPlaceholder]
  );

  const expandedState = useMemo(
    () => finalData?.reduce((acc, datum, index) => ({ ...acc, [index]: true }), {}),
    [finalData]
  );

  const excludeData = useExcludeData({
    filters: model.modelData.config.filters,
    setFilters: model.setFilters
  });

  const includeData = useIncludeData({
    filters: model.modelData.config.filters,
    setFilters: model.setFilters
  });

  if (!isLoading && !data?.result) {
    return null;
  }

  return (
    <AdBreakdownTableContext.Provider
      value={{
        id: model.id,
        tableId: id,
        isPublic: disabled,
        adsAccountIds,
        currency,
        breakdowns,
        withCompare,
        compareMetrics,
        setCompareMetrics,
        focusedExternally
      }}
    >
      <Table
        id={model.id}
        type={type}
        chartType={model.modelData.config.selectedVisualization}
        setChartType={model.setChartType}
        scrollToRef={scrollToRef}
        modelColumns={modelColumns}
        data={finalData}
        sortConfig={sortConfig}
        pagination={pagination}
        paginationMeta={paginationMeta}
        columns={columns}
        summary={summary}
        width={width}
        disabled={disabled}
        isLoading={isLoading}
        showPlaceholder={showPlaceholder}
        showHeaderPlaceholder={showHeaderPlaceholder}
        setModelColumns={setModelColumns}
        setBreakdown={setBreakdown}
        openData={openData}
        openMedia={openMedia}
        excludeData={excludeData}
        includeData={includeData}
        onSortChange={handleSortChange}
        onPaginationChange={handlePaginationChange}
        expandedState={expandedState}
        focusedKey={focusedKey}
        setFocusedKey={setFocusedKey}
        disableUI={disableUI}
        isWidget={isWidget}
        metricPreset={metricPreset}
        setMetricPreset={setMetricPreset}
      />
    </AdBreakdownTableContext.Provider>
  );
};
