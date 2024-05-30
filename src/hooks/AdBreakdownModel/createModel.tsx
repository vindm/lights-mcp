import type { Dispatch, SetStateAction } from 'react';
import { populateColumnsWithVisualizationColumns } from '#/src/hooks/AdBreakdownModel/columns/populateColumnsWithVisualizationColumns';
import { clearSort, resetPagination } from '#/src/hooks/AdBreakdownModel/utils';
import { buildVisualization } from '#/src/hooks/AdBreakdownModel/visualization/buildVisualization';
import { visualizationDeclarations } from '#/src/hooks/AdBreakdownModel/visualization/visualizationDeclarations';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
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
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { createColumn } from './utils/columns';
import { updateVisualizationAxisColumns } from './visualization/axisColumns';

export function createModel(
  setValue: Dispatch<SetStateAction<AdBreakdownSpecs>>,
  modelFieldsMap?: ModelFieldsMap
): AdBreakdownModelSetters {
  return {
    setChartType(chartType: ChartType) {
      setValue((modelData) => {
        console.log(
          'setChart',
          modelData,
          buildVisualization(
            {
              ...modelData,
              config: {
                ...modelData.config,
                selectedVisualization: chartType
              }
            },
            { modelFieldsMap }
          )
        );
        return {
          ...modelData,
          config: {
            ...modelData.config,
            selectedVisualization: chartType
          },
          visualization: buildVisualization(
            {
              ...modelData,
              config: {
                ...modelData.config,
                selectedVisualization: chartType
              }
            },
            { modelFieldsMap }
          )
        };
      });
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
        const nextColumns = [
          createColumn(breakdown) as AdBreakdownSpecsColumn,
          ...modelData.columns.filter(
            (column) => column.propertyName !== modelData.config.breakdown
          )
        ];

        const nextVisualization = updateVisualizationAxisColumns({
          modelData,
          modelFieldsMap,
          visualizationType: modelData.config.selectedVisualization,
          axis: visualizationDeclarations[modelData.config.selectedVisualization].breakdownAxis,
          axisColumns: [
            createColumn(
              breakdown,
              visualizationDeclarations[modelData.config.selectedVisualization].breakdownAxis
            ) as AdBreakdownSpecsColumn
          ]
        });

        const nextVisualizations = (Object.keys(modelData.visualizations) as ChartType[]).reduce(
          (acc, visualizationType) => {
            return {
              ...acc,
              [visualizationType]: updateVisualizationAxisColumns({
                modelData,
                modelFieldsMap,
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
          visualization: nextVisualization,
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
        return {
          ...modelData,
          visualization: visualization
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
          visualization: {
            ...modelData.visualization,
            config:
              typeof config === 'function' ? config(modelData.visualization?.config || {}) : config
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

        const nextColumns =
          axis === AxisAssignment.Y
            ? // ensure selected visualization measurements are included in columns
              populateColumnsWithVisualizationColumns(modelData.columns, axisColumns)
            : modelData.columns;

        const nextVisualization = updateVisualizationAxisColumns({
          modelData,
          axisColumns,
          axis,
          visualizationType,
          modelFieldsMap
        });

        return {
          ...modelData,
          columns: nextColumns,
          visualization: nextVisualization
        };
      });
    }
  };
}
