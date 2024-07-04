'use client';
import { createColumnHelper } from '@tanstack/react-table';
import React, { useCallback, useMemo } from 'react';
import { useWhyDidYouUpdate } from '#/packages/ui';
import { getMetricCardDataFromField } from '#/src/components/metrics/MetricCard';
import { getMeasurementOptions } from '#/src/components/metrics/utils';
import { useTablePagination } from '#/src/components/visualizations/AdBreakdownTable/useTablePagination';
import { useSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { getVisualizationColumns } from '#/src/hooks/AdBreakdownModel/utils';
import {
  getLimitedVisualizationAxisColumns,
  getVisualizationAxisColumns
} from '#/src/hooks/AdBreakdownModel/visualization/axisColumns';
import { useModelFields } from '#/src/hooks/useModelFields';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import type { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import type { ModelField } from '#/src/types/ModelField';
import { formatValueFull } from '#/src/utils/format/formatValueFull';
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
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
}

export const AdBreakdownTable: React.FC<AdBreakdownTableProps> = (props) => {
  const {
    id,
    model,
    data,
    isError,
    isLoading,
    selectedRowsLimit,
    selectedColumnsLimit,
    countAdId = DEFAULT_SELECTED_ITEMS_COUNT,
    width,
    disabled,
    openData,
    openMedia
  } = props;

  useWhyDidYouUpdate('AdBreakdownTable', props);
  console.time('prepare-AdBreakdownTable');

  const modelData = model.modelData;
  const modelColumns = modelData.columns;
  const selectedRows = modelData.config.selectedRows;
  const selectedVisualization = modelData.config.selectedVisualization;
  const pagination = modelData.pagination;
  const breakdown = modelData.config.breakdown;
  const includeThumbnail = model.includeThumbnail;

  const adsAccount = useWorkspaceAdsAccount(modelData.config.adsAccountId);

  const { modelFields, modelFieldsMap } = useModelFields(modelData.config.adsAccountId);
  const measurementOptions = useMemo(() => getMeasurementOptions(modelFields), [modelFields]);

  const setModelColumns = model.setColumns;
  const setAxisColumns = model.setVisualizationColumns;
  const getAxisColumns = useCallback(
    (
      axis: AxisAssignment,
      viz: ChartType = model.modelData.config.selectedVisualization,
      nolimit?: boolean
    ) => {
      return nolimit
        ? getVisualizationAxisColumns(getVisualizationColumns(model.modelData), axis)
        : getLimitedVisualizationAxisColumns(model.modelData, axis, viz);
    },
    [model.modelData]
  );
  const setSelectedRows = model.setSelectedRows;

  const initialSelectedColumns = useMemo(() => {
    const axis = getAxisColumns(AxisAssignment.Y)?.map((col) => col.propertyName);

    return (modelColumns || [])
      .filter((c) => axis?.includes(c.propertyName))
      .map((column) => column.propertyName);
  }, [modelColumns, getAxisColumns]);

  const [selectedColumns, setSelectedColumns] = useSelectedColumnsState(
    initialSelectedColumns,
    (selectedColumns: AdBreakdownSpecsColumn['propertyName'][]) => {
      setAxisColumns(selectedColumns, AxisAssignment.Y);
    }
  );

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

  const columns = useMemo(
    () =>
      dataFields.map((it: ModelField, i: number) =>
        columnHelper.accessor(it.propertyName, {
          size: getFieldDefaultColumnSize(i, dataFields, width),
          meta: {
            label: it.name,
            field: it,
            tip: getMetricCardDataFromField(it)
          } as ColumnMeta,
          header: it.name,
          cell: (info) => {
            const value = info.getValue();

            return formatValueFull(value, it.renderFormat, adsAccount?.currency);
          }
        })
      ),
    [dataFields, width, adsAccount?.currency]
  );

  const isImporting = !isLoading && !isError && !data?.completed;

  const showPlaceholder = !selectedRows || ((isLoading || isImporting) && !data?.result?.length);
  const showHeaderPlaceholder = isImporting || (isLoading && !data?.result);

  const placeholderData = useMemo(
    () => getPlaceholderData(dataFields, countAdId),
    [dataFields, countAdId]
  );

  const { sortConfig, handleSortChange } = useTableSort({ model });
  const { scrollToRef, paginationMeta, handlePaginationChange } = useTablePagination({
    model,
    isPublic: disabled,
    enabled: Boolean(data?.result?.length > 0)
  });
  const summary = useTableSummary({
    model,
    dataFields: dataFields,
    queryResult: data?.result,
    isPublic: disabled
  });
  console.timeEnd('prepare-AdBreakdownTable');

  if (!isLoading && !data?.result && Boolean(selectedRows)) {
    return null;
  }

  return (
    <Table
      id={id}
      key={model.id}
      scrollToRef={scrollToRef}
      breakdown={breakdown}
      adsAccount={adsAccount}
      modelColumns={modelColumns}
      queryResult={data?.result}
      placeholderData={placeholderData}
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
      measurementOptions={measurementOptions}
      selectedRows={selectedRows}
      selectedColumns={selectedColumns}
      selectedRowsLimit={selectedRowsLimit}
      selectedColumnsLimit={selectedColumnsLimit}
      selectedVisualization={selectedVisualization}
      setSelectedRows={setSelectedRows}
      setSelectedColumns={setSelectedColumns}
      setModelColumns={setModelColumns}
      setAxisColumns={setAxisColumns}
      getAxisColumns={getAxisColumns}
      includeThumbnail={includeThumbnail}
      openData={openData}
      openMedia={openMedia}
      onSortChange={handleSortChange}
      onPaginationChange={handlePaginationChange}
    />
  );
};
