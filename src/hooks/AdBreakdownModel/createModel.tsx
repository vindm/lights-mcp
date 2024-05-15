import type { Dispatch, SetStateAction } from 'react';
import { clearSort, resetPagination } from '#/src/hooks/AdBreakdownModel/utils';
import { compileRequestFields } from '#/src/hooks/AdBreakdownModel/utils/compileRequestFields';
import {
  AdBreakdownModelSetters,
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AdBreakdownSpecsFilter,
  AdBreakdownSpecsPeriod,
  AdBreakdownSpecsSort,
  AdBreakdownSpecsVisualization,
  AxisAssignment,
  Pagination
} from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { updateAxisColumns } from './utils/axisColumns';
import { createBaseColumn, createColumn } from './utils/columns';

export function createModel(
  setValue: Dispatch<SetStateAction<AdBreakdownSpecs>>
): AdBreakdownModelSetters {
  return {
    setChartType(chartType: ChartType) {
      setValue((prev) => ({
        ...prev,
        config: { ...prev.config, selectedVisualization: chartType }
      }));
    },

    setAdsAccountId(adsAccountId: string) {
      setValue((prev) => ({
        ...prev,
        pagination: resetPagination(prev.pagination),
        config: {
          ...prev.config,
          adsAccountId,
          selectedRows: undefined,
          sort: clearSort(prev.config)
        }
      }));
    },

    setDateRange(
      period: AdBreakdownSpecsPeriod | null,
      timeRangeType: TIME_RANGE_TYPE = TIME_RANGE_TYPE.CUSTOM
    ) {
      setValue((prev) => ({
        ...prev,
        pagination: resetPagination(prev.pagination),
        config: { ...prev.config, period, timeRangeType, selectedRows: undefined }
      }));
    },

    setBreakdown(breakdown: Breakdown) {
      setValue((prev) => ({
        ...prev,
        pagination: resetPagination(prev.pagination),
        config: {
          ...prev.config,
          breakdown,
          selectedRows: undefined,
          sort: clearSort(prev.config, true)
        },
        columns: compileRequestFields(
          [
            createColumn(breakdown),
            ...prev.columns.filter((column) => column.propertyName !== prev.config.breakdown)
          ],
          ChartType.TABLE,
          prev.config
        ),
        visualizations: (
          Object.entries(prev.visualizations) as [ChartType, AdBreakdownSpecsVisualization][]
        ).reduce(
          (acc, [chartType, data]) => ({
            ...acc,
            [chartType]: {
              ...data,
              columns: compileRequestFields(
                [
                  createColumn(
                    breakdown,
                    chartType === ChartType.LINE ? AxisAssignment.SERIES : AxisAssignment.X
                  ),
                  ...data.columns.filter((column) => column.propertyName !== prev.config.breakdown)
                ],
                chartType,
                prev.config
              )
            }
          }),
          {} as AdBreakdownSpecs['visualizations']
        )
      }));
    },

    setFilters(filters: AdBreakdownSpecsFilter[]) {
      setValue((prev) => ({
        ...prev,
        pagination: resetPagination(prev.pagination),
        config: { ...prev.config, filters, selectedRows: undefined }
      }));
    },

    setPagination(pagination: Pagination | ((pagination?: Pagination) => Pagination)) {
      setValue((prev) => ({
        ...prev,
        pagination: typeof pagination === 'function' ? pagination(prev.pagination) : pagination
      }));
    },

    setSorting(sort: AdBreakdownSpecsSort[]) {
      setValue((prev) => ({ ...prev, config: { ...prev.config, sort } }));
    },

    setSelectedRows(items: string[]) {
      setValue((prev) => ({ ...prev, config: { ...prev.config, selectedRows: items } }));
    },

    setColumns(columns: AdBreakdownSpecsColumn[]) {
      setValue((prev) => ({ ...prev, columns }));
    },

    setVisualizations(visualizations: AdBreakdownSpecsVisualization, viz?: ChartType) {
      setValue((prev) => {
        viz || (viz = prev.config.selectedVisualization);

        return {
          ...prev,
          visualizations: { ...prev.visualizations, [viz]: visualizations }
        };
      });
    },

    setVisualizationsConfig(
      config:
        | AdBreakdownSpecsVisualization['config']
        | ((
            prev: AdBreakdownSpecsVisualization['config']
          ) => AdBreakdownSpecsVisualization['config']),
      viz?: ChartType
    ) {
      setValue((prev) => {
        viz || (viz = prev.config.selectedVisualization);

        return {
          ...prev,
          visualizations: {
            ...prev.visualizations,
            [viz]: {
              ...prev.visualizations[viz],
              config:
                typeof config === 'function' ? config(prev.visualizations[viz].config) : config
            }
          }
        };
      });
    },

    setAxisColumns(
      columns: (AdBreakdownSpecsColumn | string)[],
      axis: AxisAssignment,
      viz?: ChartType
    ) {
      setValue((prev) => {
        viz || (viz = prev.config.selectedVisualization);

        return {
          ...prev,
          visualizations: {
            ...prev.visualizations,
            [viz]: {
              ...prev.visualizations[viz],
              columns: updateAxisColumns(prev, columns, axis, viz)
            }
          },
          // ensure selected visualization measurements are included in columns
          columns:
            axis === AxisAssignment.Y
              ? [
                  ...prev.columns,
                  ...columns
                    .map(createBaseColumn)
                    .filter(
                      (column) =>
                        !prev.columns.some(
                          (tableColumn) => tableColumn.propertyName === column.propertyName
                        )
                    )
                ]
              : prev.columns
        };
      });
    }
  };
}
