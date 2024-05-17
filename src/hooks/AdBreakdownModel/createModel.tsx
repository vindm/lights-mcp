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
import type { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import type { ModelField } from '#/src/types/ModelField';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { updateVisualizationAxisColumns, visualizationDeclarations } from './utils/axisColumns';
import { createColumn, populateColumnsWithVisualizationColumns } from './utils/columns';

export function createModel(
  setValue: Dispatch<SetStateAction<AdBreakdownSpecs>>,
  modelFields?: ModelField[]
): AdBreakdownModelSetters {
  return {
    setChartType(chartType: ChartType) {
      setValue((modelData) => ({
        ...modelData,
        config: {
          ...modelData.config,
          selectedVisualization: chartType
        }
      }));
    },

    setAdsAccountId(adsAccountId: string) {
      setValue((modelData) => ({
        ...modelData,
        pagination: resetPagination(modelData.pagination),
        config: {
          ...modelData.config,
          adsAccountId,
          selectedRows: undefined,
          sort: clearSort(modelData.config)
        }
      }));
    },

    setDateRange(
      period: AdBreakdownSpecsPeriod | null,
      timeRangeType: TIME_RANGE_TYPE = TIME_RANGE_TYPE.CUSTOM
    ) {
      setValue((modelData) => ({
        ...modelData,
        pagination: resetPagination(modelData.pagination),
        config: {
          ...modelData.config,
          period,
          timeRangeType,
          selectedRows: undefined
        }
      }));
    },

    setBreakdown(breakdown: Breakdown) {
      setValue((modelData) => {
        const nextColumns = compileRequestFields(
          [
            createColumn(breakdown) as AdBreakdownSpecsColumn,
            ...modelData.columns.filter(
              (column) => column.propertyName !== modelData.config.breakdown
            )
          ],
          ChartType.TABLE,
          modelData.config
        );

        const nextVisualizations = (Object.keys(modelData.visualizations) as ChartType[]).reduce(
          (acc, visualizationType) => {
            return {
              ...acc,
              [visualizationType]: updateVisualizationAxisColumns({
                modelData,
                modelFields,
                visualizationType,
                axis: visualizationDeclarations[visualizationType].breakdownAxis,
                axisColumns: [
                  createColumn(
                    breakdown,
                    visualizationDeclarations[visualizationType].breakdownAxis
                  ) as AdBreakdownSpecsColumn
                ]
              })
            };
          },
          {} as AdBreakdownSpecs['visualizations']
        );

        return {
          ...modelData,
          pagination: resetPagination(modelData.pagination),
          config: {
            ...modelData.config,
            breakdown,
            selectedRows: undefined,
            sort: clearSort(modelData.config, true)
          },
          columns: nextColumns,
          visualizations: nextVisualizations
        };
      });
    },

    setFilters(filters: AdBreakdownSpecsFilter[]) {
      setValue((modelData) => ({
        ...modelData,
        pagination: resetPagination(modelData.pagination),
        config: {
          ...modelData.config,
          filters,
          selectedRows: undefined
        }
      }));
    },

    setPagination(pagination: Pagination | ((pagination?: Pagination) => Pagination)) {
      setValue((modelData) => ({
        ...modelData,
        pagination: typeof pagination === 'function' ? pagination(modelData.pagination) : pagination
      }));
    },

    setSorting(sort: AdBreakdownSpecsSort[]) {
      setValue((modelData) => ({
        ...modelData,
        config: {
          ...modelData.config,
          sort
        }
      }));
    },

    setSelectedRows(items: string[]) {
      setValue((modelData) => ({
        ...modelData,
        config: {
          ...modelData.config,
          selectedRows: items
        }
      }));
    },

    setColumns(columns: AdBreakdownSpecsColumn[]) {
      setValue((modelData) => ({
        ...modelData,
        columns
      }));
    },

    setVisualization(visualization: AdBreakdownSpecsVisualization, visualizationType?: ChartType) {
      setValue((modelData) => {
        visualizationType || (visualizationType = modelData.config.selectedVisualization);

        return {
          ...modelData,
          visualizations: {
            ...modelData.visualizations,
            [visualizationType]: visualization
          }
        };
      });
    },

    setVisualizationConfig(
      config:
        | AdBreakdownSpecsVisualization['config']
        | ((
            prev: AdBreakdownSpecsVisualization['config']
          ) => AdBreakdownSpecsVisualization['config']),
      visualizationType?: ChartType
    ) {
      setValue((modelData) => {
        visualizationType || (visualizationType = modelData.config.selectedVisualization);

        return {
          ...modelData,
          visualizations: {
            ...modelData.visualizations,
            [visualizationType]: {
              ...modelData.visualizations[visualizationType],
              config:
                typeof config === 'function'
                  ? config(modelData.visualizations[visualizationType].config)
                  : config
            }
          }
        };
      });
    },

    setVisualizationColumns(
      axisColumns: (AdBreakdownSpecsColumn | string)[],
      axis: AxisAssignment,
      visualizationType?: ChartType
    ) {
      setValue((modelData) => {
        visualizationType || (visualizationType = modelData.config.selectedVisualization);

        return {
          ...modelData,
          visualizations: {
            ...modelData.visualizations,
            [visualizationType]: updateVisualizationAxisColumns({
              modelData,
              axisColumns,
              axis,
              visualizationType,
              modelFields
            })
          },
          columns:
            axis === AxisAssignment.Y
              ? // ensure selected visualization measurements are included in columns
                populateColumnsWithVisualizationColumns(modelData.columns, axisColumns)
              : modelData.columns
        };
      });
    }
  };
}
