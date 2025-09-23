import { createColumnHelper } from '@tanstack/react-table';
import React, { useMemo } from 'react';
import { FieldRenderFormat, ModelField } from '#/packages/model-field';
import { isMeasurableField } from '#/packages/model-field/constants/modelFields';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { getGroupingLabel } from '#/packages/model-field/utils/getGroupingLabel';
import { normalizeBreakdownTitle } from '#/packages/model-field/utils/normalizeBreakdownTitle';
import { getMetricCardDataFromField } from '#/src/components/metrics/MetricCard';
import { CellChangeLabel } from '#/src/components/visualizations/AdBreakdownTable/CellChangeLabel';
import { useTableColumnSelection } from '#/src/components/visualizations/AdBreakdownTable/useTableColumnSelection';
import {
  getFieldDefaultColumnSizes,
  getFieldExportColumnSizes
} from '#/src/components/visualizations/AdBreakdownTable/utils';
import { useVisualizationColorScales } from '#/src/components/visualizations/useVisualizationColorScales';
import { createPeriod } from '#/src/utils/date/createPeriod';
import { getCompareDateRangeLabel, getDateRangeLabel } from '#/src/utils/date/getDateRangeLabel';

const columnHelper = createColumnHelper<any>();
export const useTableColumns = (props) => {
  const {
    dataFields,
    model,
    data,
    isError,
    isLoading,
    width,
    selectedColumns,
    setSelectedColumns,
    selectedColumnsLimit,
    compareMetrics,
    setCompareMetrics,
    withCompare,
    isExport
  } = props;

  const { modelData, adsAccounts } = model;
  const { modelFieldsMap } = useModelFieldsByAdsAccounts(adsAccounts);

  const selectedVisualization = modelData.config.selectedVisualization;
  const breakdowns = modelData.config.breakdowns;
  const tableBreakdowns = useMemo(
    () => (breakdowns?.length === 0 ? [Breakdown.NONE] : breakdowns),
    [breakdowns]
  );
  const currency = modelData.config.convertToCurrency ?? adsAccounts?.[0]?.currency;

  const isImporting = !isLoading && !isError && !data?.completed;
  const showPlaceholder = isLoading || isImporting;
  const showHeaderPlaceholder = isImporting || (isLoading && !data?.result);

  const { isOverLimit, isSelectionAllowed, handleMeasurementSelection } = useTableColumnSelection({
    selectedColumns,
    selectedColumnsLimit,
    showHeaderPlaceholder,
    setSelectedColumns
  });

  const { columnColorScale } = useVisualizationColorScales({
    rows: data?.result,
    columns: selectedColumns,
    showPlaceholder,
    selectedVisualization,
    modelFieldsMap
  });

  const columnSizes = useMemo(
    () =>
      isExport
        ? getFieldExportColumnSizes(dataFields, width, tableBreakdowns)
        : getFieldDefaultColumnSizes(dataFields, width, tableBreakdowns),
    [isExport, dataFields, width, tableBreakdowns]
  );

  const dateRangeLabel =
    getDateRangeLabel(modelData.config.period, modelData.config.timeRangeType, {}) || '';

  const compareDateRangeLabel =
    (withCompare &&
      getCompareDateRangeLabel(
        createPeriod(modelData.config.period, modelData.config.timeRangeType),
        modelData.config.comparePeriod,
        modelData.config.compareTo,
        {}
      )) ||
    '';

  const columns = useMemo(() => {
    const isAnyCompareExpanded = Object.values(compareMetrics).includes(true);

    return dataFields
      .map((it: ModelField, i: number) => {
        const id = it.propertyName;
        const size = columnSizes[i];
        const meta = {
          label: it.name,
          field: it
        };
        const header = getGroupingLabel(it);
        const column = { id, size, meta, header };

        if (tableBreakdowns?.includes(id)) {
          return columnHelper.accessor(id, {
            ...column,
            meta: meta,
            header: column.header,
            cell: (info) => {
              return (
                normalizeBreakdownTitle({
                  data: info.row.original,
                  adsAccounts,
                  keys: [id]
                }) || 'None'
              );
            }
          });
        }

        const selected = selectedColumns?.includes(id);
        const color = columnColorScale(column.id);
        const tip =
          id && !isSelectionAllowed && !selected
            ? `Only ${selectedColumnsLimit} metrics can be selected`
            : getMetricCardDataFromField(it);

        const compareExpanded = compareMetrics?.[id];
        const setCompareExpanded =
          withCompare &&
          ((expanded: boolean) =>
            setCompareMetrics((prev) => ({
              ...prev,
              [column.id]: expanded
            })));

        const metricColumnMeta = {
          ...meta,
          color,
          tip,
          isSelectionAllowed,
          isOverLimit,
          selected,
          onSelected: handleMeasurementSelection,
          expanded: compareExpanded,
          setExpanded: setCompareExpanded
        };

        if (!isMeasurableField(id)) {
          return columnHelper.accessor(id, {
            ...column,
            meta: metricColumnMeta,
            cell: (info) =>
              normalizeBreakdownTitle({
                data: info.row.original,
                adsAccounts,
                keys: [id]
              }) || 'None'
          });
        }

        if (!withCompare) {
          return columnHelper.accessor(id, {
            ...column,
            meta: metricColumnMeta,
            cell: (info) =>
              formatValueFull(
                info.getValue(),
                it.renderFormat,
                currency,
                info.row.original.countAdId
              )
          });
        }

        if (withCompare && !compareExpanded && !isAnyCompareExpanded) {
          return columnHelper.accessor(id, {
            ...column,
            meta: metricColumnMeta,
            cell: (info) => (
              <div className={'flex items-center gap-2 truncate max-w-full'}>
                <div className={'truncate'}>
                  {formatValueFull(
                    info.getValue(),
                    it.renderFormat,
                    currency,
                    info.row.original.countAdId
                  )}
                </div>

                <CellChangeLabel field={it} datum={info.row.original} />
              </div>
            )
          });
        }

        if (withCompare && (compareExpanded || isAnyCompareExpanded)) {
          return columnHelper.group({
            id,
            header: it.name,
            meta: metricColumnMeta,
            columns: [
              columnHelper.accessor(id, {
                id: `${id}_current`,
                size: Math.max(size / 4, 130),
                meta: metricColumnMeta,
                header: dateRangeLabel,
                cell: (info) => {
                  return (
                    <div className={'inline-flex items-center gap-2 truncate max-w-full'}>
                      <div>
                        {formatValueFull(
                          info.getValue(),
                          it.renderFormat,
                          currency,
                          info.row.original.countAdId
                        )}
                      </div>
                      {!compareExpanded ? (
                        <CellChangeLabel
                          field={it}
                          datum={info.row.original}
                          onClick={() =>
                            setCompareMetrics((prev) => ({
                              ...prev,
                              [id]: true
                            }))
                          }
                        />
                      ) : null}
                    </div>
                  );
                }
              }),
              !compareExpanded
                ? null
                : columnHelper.accessor((value) => value.previousPeriod?.[id], {
                    id: `${id}_prev`,
                    size: Math.max(size / 4, 130),
                    meta: metricColumnMeta,
                    header: compareDateRangeLabel,
                    cell: (value) =>
                      formatValueFull(
                        value.getValue(),
                        it.renderFormat,
                        currency,
                        value.row.original.countAdId
                      )
                  }),
              !compareExpanded
                ? null
                : columnHelper.accessor((value) => value[id] - value.previousPeriod?.[id], {
                    id: `${id}_prev_change`,
                    size: Math.max(size / 4, 130),
                    meta: metricColumnMeta,
                    header: 'Change',
                    cell: (value) =>
                      formatValueFull(
                        value.getValue(),
                        it.renderFormat,
                        currency,
                        value.row.original.countAdId
                      )
                  }),
              !compareExpanded
                ? null
                : columnHelper.accessor(
                    (value) => {
                      return value.previousPeriod?.[id] === 0
                        ? value[it.propertyName] > 0
                          ? 1
                          : 0
                        : value.previousPeriod?.[id]
                          ? (value[id] - value.previousPeriod?.[id]) / value.previousPeriod?.[id]
                          : null;
                    },
                    {
                      id: `${id}_prev_change_rate`,
                      size: Math.max(size / 4, 130),
                      meta: { ...metricColumnMeta, renderFormat: FieldRenderFormat.PERCENTAGE },
                      header: 'Change (%)',
                      cell: (info) => <CellChangeLabel field={it} datum={info.row.original} />
                    }
                  )
            ].filter(Boolean)
          });
        }
      })
      .flat()
      .filter(Boolean);
  }, [
    dataFields,
    currency,
    adsAccounts,
    dateRangeLabel,
    columnSizes,
    compareMetrics,
    compareDateRangeLabel,
    selectedColumns,
    isSelectionAllowed,
    isOverLimit,
    selectedColumnsLimit,
    withCompare,
    setCompareMetrics,
    handleMeasurementSelection,
    columnColorScale,
    tableBreakdowns
  ]);

  return columns;
};
