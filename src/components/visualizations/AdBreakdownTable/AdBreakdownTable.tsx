'use client';
import { createColumnHelper } from '@tanstack/react-table';
import React, { useMemo, useState } from 'react';
import { NOT_MEASURABLE_MODEL_FIELDS } from '#/packages/model-field/constants/modelFields';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { FieldRenderFormat, ModelField } from '#/packages/model-field/types/ModelField';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { getGroupingLabel } from '#/packages/model-field/utils/getGroupingLabel';
import { firstLetterUp } from '#/packages/ui';
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import { getMetricCardDataFromField } from '#/src/components/metrics/MetricCard';
import { AdBreakdownTableContext } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTableContext';
import { CellChangeLabel } from '#/src/components/visualizations/AdBreakdownTable/CellChangeLabel';
import { useTableFieldsWitCompare } from '#/src/components/visualizations/AdBreakdownTable/useTableFieldsWitCompare';
import { useTablePagination } from '#/src/components/visualizations/AdBreakdownTable/useTablePagination';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { getDateRangeLabel } from '#/src/utils/date/getDateRangeLabel';
import { Table } from './Table';
import { useTableSort } from './useTableSort';
import { useTableSummary } from './useTableSummary';
import {
  ColumnMeta,
  buildPlaceholderDataFields,
  getFieldDefaultColumnSize,
  getFieldExportColumnSize,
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
  isExport?: boolean;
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
    setSelectedColumns,
    isExport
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

  const allFields = useMemo<ModelField[]>(() => {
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
      allFields.map(
        (it: ModelField) =>
          ({
            label: it.name,
            field: it,
            tip: getMetricCardDataFromField(it)
          }) as ColumnMeta
      ),
    [allFields]
  );

  const [compareMetrics, setCompareMetrics] = useState({});
  const withCompare = modelData.config.comparePeriod || modelData.config.compareTimeRangeType;

  const columnSizes = useMemo(
    () =>
      allFields.map((it: ModelField, i) =>
        isExport
          ? getFieldExportColumnSize(i, allFields, width)
          : getFieldDefaultColumnSize(i, allFields, width)
      ),
    [allFields, isExport, width]
  );

  const columns = useMemo(
    () =>
      allFields.map((it: ModelField, i: number) =>
        i === 0 || !withCompare || NOT_MEASURABLE_MODEL_FIELDS.includes(it.propertyName)
          ? columnHelper.accessor(it.propertyName, {
              size: columnSizes[i],
              meta: columnMetas[i],
              header: getGroupingLabel(it)?.split(' ').map(firstLetterUp).join(' '),
              cell: (value) => formatValueFull(value.getValue(), it.renderFormat, currency)
            })
          : !compareMetrics[it.propertyName] && !Object.values(compareMetrics).includes(true)
            ? columnHelper.accessor((value) => value[it.propertyName], {
                id: it.propertyName,
                size: columnSizes[i],
                meta: columnMetas[i],
                header: getGroupingLabel(it)?.split(' ').map(firstLetterUp).join(' '),
                cell: (info) => (
                  <div className={'flex items-center gap-2 truncate max-w-full'}>
                    <div className={'truncate'}>
                      {formatValueFull(info.getValue(), it.renderFormat, currency)}
                    </div>

                    <CellChangeLabel
                      field={it}
                      datum={info.row.original}
                      onClick={() =>
                        setCompareMetrics((prev) => ({ ...prev, [it.propertyName]: true }))
                      }
                    />
                  </div>
                )
              })
            : columnHelper.group({
                id: it.propertyName,
                header: it.name,
                meta: columnMetas[i],
                columns: [
                  columnHelper.accessor((value) => value[it.propertyName], {
                    id: `${it.propertyName}_current`,
                    size: Math.max(columnSizes[i] / 4, 130),
                    meta: columnMetas[i],
                    header:
                      getDateRangeLabel(
                        modelData.config.period,
                        modelData.config.timeRangeType,
                        {}
                      ) || '',
                    cell: (info) => {
                      return (
                        <div className={'inline-flex items-center gap-2 truncate max-w-full'}>
                          <div>{formatValueFull(info.getValue(), it.renderFormat, currency)}</div>
                          {!compareMetrics[it.propertyName] ? (
                            <CellChangeLabel
                              field={it}
                              datum={info.row.original}
                              onClick={() =>
                                setCompareMetrics((prev) => ({ ...prev, [it.propertyName]: true }))
                              }
                            />
                          ) : null}
                        </div>
                      );
                    }
                  }),
                  !compareMetrics[it.propertyName]
                    ? null
                    : columnHelper.accessor((value) => value.previousPeriod?.[it.propertyName], {
                        id: `${it.propertyName}_prev`,
                        size: Math.max(columnSizes[i] / 4, 130),
                        meta: columnMetas[i],
                        header:
                          getDateRangeLabel(
                            modelData.config.comparePeriod,
                            modelData.config.compareTimeRangeType,
                            {}
                          ) || '',
                        cell: (value) =>
                          formatValueFull(value.getValue(), it.renderFormat, currency)
                      }),
                  !compareMetrics[it.propertyName]
                    ? null
                    : columnHelper.accessor(
                        (value) => value[it.propertyName] - value.previousPeriod?.[it.propertyName],
                        {
                          id: `${it.propertyName}_prev_change`,
                          size: Math.max(columnSizes[i] / 4, 130),
                          meta: columnMetas[i],
                          header: 'Change',
                          cell: (value) =>
                            formatValueFull(value.getValue(), it.renderFormat, currency)
                        }
                      ),
                  !compareMetrics[it.propertyName]
                    ? null
                    : columnHelper.accessor(
                        (value) => {
                          return value.previousPeriod?.[it.propertyName] === 0
                            ? value[it.propertyName] > 0
                              ? 1
                              : 0
                            : value.previousPeriod?.[it.propertyName]
                              ? (value[it.propertyName] - value.previousPeriod?.[it.propertyName]) /
                                value.previousPeriod?.[it.propertyName]
                              : null;
                        },
                        {
                          id: `${it.propertyName}_prev_change_rate`,
                          size: Math.max(columnSizes[i] / 4, 130),
                          meta: { ...columnMetas[i], renderFormat: FieldRenderFormat.PERCENTAGE },
                          header: 'Change (%)',
                          cell: (info) => <CellChangeLabel field={it} datum={info.row.original} />
                        }
                      )
                ].filter(Boolean)
              })
      ),
    [allFields, columnSizes, columnMetas, currency, modelData.config, compareMetrics]
  );

  const isImporting = !isLoading && !isError && !data?.completed;

  const showPlaceholder = !data?.result?.length || isLoading || isImporting;
  const showHeaderPlaceholder = isImporting || (isLoading && !data?.result);

  const placeholderData = useMemo(
    () => getPlaceholderData(allFields, countAdId),
    [allFields, countAdId]
  );

  const { sortConfig, handleSortChange } = useTableSort({ model });
  const { scrollToRef, paginationMeta, handlePaginationChange } = useTablePagination({
    model,
    isPublic: disabled,
    enabled: Boolean(data?.result?.length && !model.isProcessing)
  });

  const summary = useTableSummary({
    model,
    enabled: Boolean(!withCompare && data?.result?.length && !model.isProcessing),
    dataFields: allFields,
    queryResult: data?.result,
    isPublic: disabled
  });

  const finalData = useMemo(
    () => (showPlaceholder ? placeholderData : data?.result),
    [data?.result, placeholderData, showPlaceholder]
  );

  const excludeData = (key, value) => {
    const filter = model.modelData.config.filters.find(
      (f) =>
        f.operator === LOGICAL_OPERATOR.AND &&
        f.conditions[0].propertyName === key &&
        f.conditions[0].operator === STRING_COMPARISON.NOT_IN
    );

    model.setFilters([
      ...model.modelData.config.filters.filter((f) => f !== filter),
      filter
        ? {
            ...filter,
            conditions: [{ ...filter.conditions[0], value: [...filter.conditions[0].value, value] }]
          }
        : {
            operator: LOGICAL_OPERATOR.AND,
            conditions: [
              {
                propertyName: key,
                operator: STRING_COMPARISON.NOT_IN,
                value: [value]
              }
            ]
          }
    ]);
  };

  if (!isLoading && !data?.result) {
    return null;
  }

  return (
    <AdBreakdownTableContext.Provider
      value={{
        tableId: id,
        id: model.id,
        adsAccountIds,
        currency,
        withCompare,
        compareMetrics,
        setCompareMetrics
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
