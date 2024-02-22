import type { Dispatch, SetStateAction } from 'react';
import {
  AdBreakdownModelSetters,
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AdBreakdownSpecsFilter,
  AdBreakdownSpecsPeriod,
  AdBreakdownSpecsSort,
  AdBreakdownSpecsVisualization,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { Breakdown } from '#/src/types/Breakdown';
import { updateAxisColumns } from './utils/axisColumns';
import { createBaseColumn, createColumn } from './utils/columns';
import { modelDefaultSort } from './initModelSpecs';
import { compileVisualizationColumns } from './utils';

const clearSort = (
  config: AdBreakdownSpecs['config'],
  safe = false
): AdBreakdownSpecs['config']['sort'] => {
  if (safe) {
    if (!config.sort || config.sort.every((sort) => sort.propertyName !== config.breakdown)) {
      return config.sort;
    }
  }

  const nextSort = config.sort.filter((sort) => sort.propertyName !== config.breakdown);

  return nextSort.length ? nextSort : modelDefaultSort;
};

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
        config: {
          ...prev.config,
          adsAccountId,
          selectedRows: undefined,
          sort: clearSort(prev.config)
        }
      }));
    },

    setPeriod(period: AdBreakdownSpecsPeriod) {
      setValue((prev) => ({
        ...prev,
        config: { ...prev.config, period, selectedRows: undefined }
      }));
    },

    setBreakdown(breakdown: Breakdown) {
      setValue((prev) => ({
        ...prev,
        config: {
          ...prev.config,
          breakdown,
          selectedRows: undefined,
          sort: clearSort(prev.config, true)
        },
        columns: [
          createColumn(breakdown),
          ...compileVisualizationColumns(
            prev.columns.filter((column) => column.propertyName !== prev.config.breakdown),
            ChartType.TABLE,
            breakdown
          )
        ],
        visualizations: (
          Object.entries(prev.visualizations) as [ChartType, AdBreakdownSpecsVisualization][]
        ).reduce(
          (acc, [chartType, data]) => ({
            ...acc,
            [chartType]: {
              ...data,
              columns: [
                createColumn(
                  breakdown,
                  chartType === ChartType.LINE ? AxisAssignment.SERIES : AxisAssignment.X
                ),
                ...compileVisualizationColumns(
                  data.columns.filter((column) => prev.config.breakdown !== column.propertyName),
                  chartType,
                  breakdown
                )
              ]
            }
          }),
          {} as AdBreakdownSpecs['visualizations']
        )
      }));
    },

    setFilters(filters: AdBreakdownSpecsFilter[]) {
      setValue((prev) => ({
        ...prev,
        config: { ...prev.config, filters, selectedRows: undefined }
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
