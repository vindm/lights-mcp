import type { Dispatch, SetStateAction } from 'react';
import { ModelFieldsMap } from '#/src/hooks/AdBreakdownModel/useModel';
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
import { clearSort, compileVisualizationColumns, resetPagination } from './utils';
import { updateAxisColumns } from './utils/axisColumns';
import { createBaseColumn, createColumn } from './utils/columns';

export function createModel(
  setValue: Dispatch<SetStateAction<AdBreakdownSpecs>>,
  modelFieldsMap?: ModelFieldsMap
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
      setValue((prev) => updateBreakdown(prev, breakdown, modelFieldsMap));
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

    setAxisColumns(
      columns: (AdBreakdownSpecsColumn | string)[],
      axis: AxisAssignment,
      viz?: ChartType
    ) {
      setValue((prev) => {
        viz || (viz = prev.config.selectedVisualization);

        const visualizationColumns = compileVisualizationColumns(
          updateAxisColumns(prev, columns, axis, viz),
          viz,
          prev.config.breakdown,
          modelFieldsMap
        );

        // ensure selected visualization measurements are included in columns
        const tableColumns =
          axis === AxisAssignment.Y
            ? compileVisualizationColumns(
                [
                  ...prev.columns,
                  ...columns
                    .map(createBaseColumn)
                    .filter(
                      (column) =>
                        !prev.columns.some(
                          (tableColumn) => tableColumn.propertyName === column.propertyName
                        )
                    )
                ],
                ChartType.TABLE,
                prev.config.breakdown,
                modelFieldsMap
              )
            : prev.columns;

        return {
          ...prev,
          visualizations: {
            ...prev.visualizations,
            [viz]: {
              ...prev.visualizations[viz],
              columns: visualizationColumns
            }
          },
          columns: tableColumns
        };
      });
    }
  };
}

const updateBreakdown = (
  prev: AdBreakdownSpecs,
  breakdown: Breakdown,
  modelFieldsMap?: ModelFieldsMap
) => {
  return {
    ...prev,
    pagination: resetPagination(prev.pagination),
    config: {
      ...prev.config,
      breakdown,
      selectedRows: undefined,
      sort: clearSort(prev.config, true)
    },
    columns: compileVisualizationColumns(
      [
        createColumn(breakdown),
        ...prev.columns.filter((column) => column.propertyName !== prev.config.breakdown)
      ],
      ChartType.TABLE,
      breakdown,
      modelFieldsMap
    ),
    visualizations: (
      Object.entries(prev.visualizations) as [ChartType, AdBreakdownSpecsVisualization][]
    ).reduce(
      (acc, [chartType, data]) => ({
        ...acc,
        [chartType]: {
          ...data,
          columns: compileVisualizationColumns(
            [
              createColumn(
                breakdown,
                chartType === ChartType.LINE ? AxisAssignment.SERIES : AxisAssignment.X
              ),
              ...data.columns.filter((column) => column.propertyName !== prev.config.breakdown)
            ],
            chartType,
            breakdown,
            modelFieldsMap
          )
        }
      }),
      {} as AdBreakdownSpecs['visualizations']
    )
  };
};
