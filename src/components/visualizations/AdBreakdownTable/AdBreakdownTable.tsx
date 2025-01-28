'use client';
import { createColumnHelper } from '@tanstack/react-table';
import React, { useMemo } from 'react';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import type { ModelField } from '#/packages/model-field/types/ModelField';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import { getMetricCardDataFromField } from '#/src/components/metrics/MetricCard';
import { AdBreakdownTableContext } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTableContext';
import { useTablePagination } from '#/src/components/visualizations/AdBreakdownTable/useTablePagination';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import type { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { Table } from './Table';
import { useTableSort } from './useTableSort';
import { useTableSummary } from './useTableSummary';
import {
  ColumnMeta,
  buildPlaceholderDataFields,
  getFieldDefaultColumnSize,
  getPlaceholderData
} from './utils';
import { DEFAULT_SELECTED_ITEMS_COUNT } from '../utils';

const columnHelper = createColumnHelper<any>();

const excludedDimensions = ['countAdId', 'thumbnailUrl', 'largeThumbnailUrl'];

export interface AdBreakdownTableProps {
  id: string;
  disabled?: boolean;
  model: AdBreakdownModel;
  data?: AdBreakdownResult;
  isError: boolean;
  isLoading: boolean;
  selectedRowsLimit: number;
  selectedColumnsLimit: number;
  width: number;
  countAdId?: number;
  selectedColumns: UseSelectedColumnsState[0];
  setSelectedColumns: UseSelectedColumnsState[1];
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
  excludeData?: (key: string, value: any) => void;
}

export const AdBreakdownTable: React.FC<AdBreakdownTableProps> = (props) => {
  const {
    id,
    model,
    data,
    isError,
    isLoading,
    selectedColumnsLimit,
    countAdId = DEFAULT_SELECTED_ITEMS_COUNT,
    width,
    disabled,
    openData,
    openMedia,
    selectedColumns,
    setSelectedColumns
  } = props;

  const { modelData, adsAccounts } = model;
  const modelColumns = modelData.columns;
  const selectedVisualization = modelData.config.selectedVisualization;
  const pagination = modelData.pagination;
  const adsAccountIds = modelData.config.adsAccountIds;
  const breakdown = modelData.config.breakdown;
  const includeThumbnail = model.includeThumbnail;

  const { modelFieldsMap } = useModelFieldsByAdsAccounts(adsAccounts);
  const currency = modelData.config.convertToCurrency ?? adsAccounts?.[0]?.currency;

  const setModelColumns = model.setColumns;

  const dataFields = useMemo<ModelField[]>(() => {
    const fields: AdBreakdownSpecsColumn['propertyName'][] = modelColumns
      .filter(
        (column) =>
          ![
            ...excludedDimensions,
            breakdown === Breakdown.ASSET_TYPE ? null : Breakdown.ASSET_TYPE
          ].includes(column.propertyName)
      )
      .map((column) => column.propertyName)
      .sort((propertyName) => (propertyName === breakdown ? -1 : 1));

    const dataFields =
      modelFieldsMap && (fields.map((k) => modelFieldsMap.get(k)).filter(Boolean) as ModelField[]);

    return dataFields?.length ? dataFields : (buildPlaceholderDataFields(fields) as ModelField[]);
  }, [modelColumns, modelFieldsMap, breakdown]);

  const columnMetas = useMemo(
    () =>
      dataFields.map(
        (it: ModelField) =>
          ({
            label: it.name,
            field: it,
            tip: getMetricCardDataFromField(it)
          }) as ColumnMeta
      ),
    [dataFields]
  );
  const columnSizes = useMemo(
    () => dataFields.map((it: ModelField, i) => getFieldDefaultColumnSize(i, dataFields, width)),
    [dataFields]
  );

  const columns = useMemo(
    () =>
      dataFields.map((it: ModelField, i: number) =>
        columnHelper.accessor(it.propertyName, {
          size: columnSizes[i],
          meta: columnMetas[i],
          header: it.name,
          cell: (value) => formatValueFull(value.getValue(), it.renderFormat, currency)
        })
      ),
    [dataFields, columnSizes, columnMetas, currency]
  );

  const isImporting = !isLoading && !isError && !data?.completed;

  const showPlaceholder = !data?.result?.length || isLoading || isImporting;
  const showHeaderPlaceholder = isImporting || (isLoading && !data?.result);

  const placeholderData = useMemo(
    () => getPlaceholderData(dataFields, countAdId),
    [dataFields, countAdId]
  );

  const { sortConfig, handleSortChange } = useTableSort({ model });
  const { scrollToRef, paginationMeta, handlePaginationChange } = useTablePagination({
    model,
    isPublic: disabled,
    enabled: Boolean(data?.result?.length && !model.isProcessing)
  });

  const summary = useTableSummary({
    model,
    enabled: Boolean(data?.result?.length && !model.isProcessing),
    dataFields: dataFields,
    queryResult: data?.result,
    isPublic: disabled
  });

  if (!isLoading && !data?.result) {
    return null;
  }

  const finalData = showPlaceholder ? placeholderData : data?.result;

  const excludeData = (key, value) => {
    model.setFilters([
      ...model.modelData.config.filters,
      {
        operator: LOGICAL_OPERATOR.AND,
        conditions: [
          {
            propertyName: key,
            operator: STRING_COMPARISON.NOT_EQUALS,
            value
          }
        ]
      }
    ]);
  };

  return (
    <AdBreakdownTableContext.Provider
      value={{
        tableId: id,
        id: model.id,
        adsAccountIds,
        currency
      }}
    >
      <Table
        scrollToRef={scrollToRef}
        breakdown={breakdown}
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
        selectedColumns={selectedColumns}
        selectedColumnsLimit={selectedColumnsLimit}
        selectedVisualization={selectedVisualization}
        setSelectedColumns={setSelectedColumns}
        setModelColumns={setModelColumns}
        includeThumbnail={includeThumbnail}
        openData={openData}
        openMedia={openMedia}
        excludeData={excludeData}
        onSortChange={handleSortChange}
        onPaginationChange={handlePaginationChange}
      />
    </AdBreakdownTableContext.Provider>
  );
};
