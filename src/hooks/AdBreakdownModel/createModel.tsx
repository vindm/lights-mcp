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
import { createBaseColumn, createColumn } from '#/src/hooks/AdBreakdownModel/utils';

const updateAxisColumns = (
  modelData: AdBreakdownSpecs,
  newColumns: (AdBreakdownSpecsColumn | string)[],
  axis: AxisAssignment,
  viz?: ChartType
) => {
  viz || (viz = modelData.config.selectedVisualization);

  const visualization = modelData.visualizations[viz];

  return [
    ...visualization.columns.filter((column) => column.axisAssignment !== axis),
    ...newColumns.map((field) => createColumn(field, axis))
  ];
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
        config: { ...prev.config, adsAccountId, selectedRows: undefined }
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
        config: { ...prev.config, breakdown, selectedRows: undefined },
        columns: [
          createColumn(breakdown),
          ...prev.columns.filter((column) => column.propertyName !== prev.config.breakdown)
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
                ...data.columns.filter((column) => column.propertyName !== prev.config.breakdown)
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
      setValue((prev) => ({ ...prev, config: { ...prev.config, sort, selectedRows: undefined } }));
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
