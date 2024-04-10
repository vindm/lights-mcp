'use client';
import { useQuery } from '@tanstack/react-query';
import { createColumnHelper } from '@tanstack/react-table';
import { useFlag } from '@unleash/nextjs';
import React, { useCallback, useMemo } from 'react';
import httpClient from '#/src/api/backendHttpClient';
import { getMetricCardDataFromField } from '#/src/components/metrics/MetricCard';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { getFullMetricValueLabel } from '#/src/components/metrics/utils';
import type { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ChartType } from '#/src/types/ChartType';
import type { ModelField } from '#/src/types/ModelField';
import { useSummary } from './summary/useSummary';
import { Table } from './Table';
import { useTableSort } from './useTableSort';
import { buildPlaceholderDataFields, getFieldDefaultColumnSize, getPlaceholderData } from './utils';
import { DEFAULT_SELECTED_ITEMS_COUNT } from '../utils';

const columnHelper = createColumnHelper<any>();

const excludedDimensions = ['countAdId', 'thumbnailUrl', 'largeThumbnailUrl'];

interface AdBreakdownTableProps {
  disabled?: boolean;
  model: AdBreakdownModel;
  modelFields?: ModelField[];
  measurementOptions?: MetricsDropdownOption[];
  queryResult?: AdBreakdownResult['result'];
  isLoading: boolean;
  pagination: {
    pageNumber: number;
    pageSize: number;
    maxPage?: number;
    total?: number;
  };
  onPaginationChange: (pagination: any) => void;
  selectedRowsLimit: number;
  selectedColumnsLimit: number;
  width: number;
  countAdId?: number;
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
}

export function AdBreakdownTable(props: AdBreakdownTableProps) {
  const {
    model,
    modelFields,
    measurementOptions,
    queryResult,
    isLoading,
    pagination,
    onPaginationChange,
    selectedRowsLimit,
    selectedColumnsLimit,
    countAdId = DEFAULT_SELECTED_ITEMS_COUNT,
    width,
    disabled,
    openData,
    openMedia
  } = props;

  const modelData = model.modelData;
  const modelColumns = modelData.columns;
  const selectedRows = modelData.config.selectedRows;

  const dataFields = useMemo<ModelField[]>(() => {
    const fields: AdBreakdownSpecsColumn['propertyName'][] = modelColumns
      .filter(
        (column) =>
          ![
            ...excludedDimensions,
            modelData.config.breakdown === 'assetType' ? null : 'assetType'
          ].includes(column.propertyName)
      )
      .map((column) => column.propertyName)
      .sort((propertyName) => (propertyName === modelData.config.breakdown ? -1 : 1));

    const dataFields =
      modelFields &&
      (fields
        .map((k) => modelFields.find((it) => k == it.propertyName))
        .filter(Boolean) as ModelField[]);

    return dataFields?.length ? dataFields : (buildPlaceholderDataFields(fields) as ModelField[]);
  }, [modelColumns, modelData.config.breakdown, modelFields]);

  const columns = useMemo(
    () =>
      dataFields.map((it: ModelField, i: number) =>
        columnHelper.accessor(it.propertyName, {
          size: getFieldDefaultColumnSize(i, dataFields, width),
          meta: {
            label: it.name,
            field: it,
            tip: getMetricCardDataFromField(it)
          },
          header: it.name,
          cell: (info) => {
            const value = info.getValue();

            return getFullMetricValueLabel(value, it.renderFormat);
          }
        })
      ),
    [dataFields, width]
  );

  const withSummary = useFlag('superads.table.summary');
  const summary = useSummary({
    model,
    dataFields: withSummary ? dataFields : undefined,
    queryResult
  });

  const showPlaceholder = !selectedRows || (isLoading && !queryResult);
  const showHeaderPlaceholder = isLoading && !queryResult;

  const placeholderData = useMemo(
    () => getPlaceholderData(dataFields, countAdId),
    [dataFields, countAdId]
  );

  const { sortConfig, handleSortChange } = useTableSort({ model });

  if (!isLoading && !queryResult && Boolean(selectedRows)) {
    return null;
  }

  return (
    <Table
      model={model}
      columns={columns}
      placeholderData={placeholderData}
      sortConfig={sortConfig}
      onSortChange={handleSortChange}
      pagination={pagination}
      onPaginationChange={onPaginationChange}
      summary={summary}
      width={width}
      disabled={disabled}
      isLoading={isLoading}
      queryResult={queryResult}
      showPlaceholder={showPlaceholder}
      showHeaderPlaceholder={showHeaderPlaceholder}
      measurementOptions={measurementOptions}
      selectedRowsLimit={selectedRowsLimit}
      selectedColumnsLimit={selectedColumnsLimit}
      openData={openData}
      openMedia={openMedia}
    />
  );
}
