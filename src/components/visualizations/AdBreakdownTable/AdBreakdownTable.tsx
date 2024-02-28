'use client';
import React, { useMemo } from 'react';
import { useFlag } from '@unleash/nextjs';
import {
  createColumnHelper,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';
import type { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import type { ModelField } from '#/src/types/ModelField';
import { getMetricCardDataFromField } from '#/src/components/metrics/MetricCard';
import { getFullMetricValueLabel, getMeasurementOptions } from '#/src/components/metrics/utils';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { DEFAULT_SELECTED_ITEMS_COUNT } from '../utils';
import { useTableQueryResult } from '../useTableQueryResult';
import { buildPlaceholderDataFields, getFieldDefaultColumnSize, getPlaceholderData } from './utils';
import { useSummary } from './summary/useSummary';
import { useTableSort } from './useTableSort';
import { Table } from './Table';
import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';

const columnHelper = createColumnHelper<any>();

const excludedDimensions = ['countAdId', 'thumbnailUrl', 'largeThumbnailUrl', 'assetType'];

const EMPTY_DATA: [] = [];

interface AdBreakdownTableProps {
  disabled?: boolean;
  model: AdBreakdownModel;
  modelFields?: ModelField[];
  measurementOptions?: MetricsDropdownOption[];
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
    countAdId = DEFAULT_SELECTED_ITEMS_COUNT,
    width,
    disabled,
    openData,
    openMedia
  } = props;

  const modelData = model.modelData;
  const modelColumns = modelData.columns;
  const selectedRows = modelData.config.selectedRows;

  const {
    data: queryResult,
    isLoading,
    selectedRowsLimit,
    selectedColumnsLimit
  } = useTableQueryResult({ model, disabled });

  const dataFields = useMemo<ModelField[]>(() => {
    const fields: AdBreakdownSpecsColumn['propertyName'][] = modelColumns
      .filter((column) => !excludedDimensions.includes(column.propertyName))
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
  const summary = useSummary({ dataFields: withSummary ? dataFields : undefined, queryResult });

  const showPlaceholder = !selectedRows || (isLoading && !queryResult);
  const showHeaderPlaceholder = isLoading && !queryResult;

  const placeholderData = useMemo(
    () => getPlaceholderData(dataFields, countAdId),
    [dataFields, countAdId]
  );

  const { sortConfig, handleSortChange } = useTableSort({ model });

  const table = useReactTable({
    data: (showPlaceholder ? placeholderData : queryResult) || EMPTY_DATA,
    columns,
    defaultColumn: {
      minSize: 50,
      size: 150,
      maxSize: Number.MAX_SAFE_INTEGER
    },
    columnResizeMode: 'onChange',
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 20
      }
    },
    state: {
      sorting: sortConfig
    },
    manualSorting: true,
    onSortingChange: handleSortChange
  });

  return (
    <Table
      model={model}
      table={table}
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
