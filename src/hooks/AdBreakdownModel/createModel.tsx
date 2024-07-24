import type { Dispatch, SetStateAction } from 'react';
import { updateSpecsColumnsByBreakdown } from '#/src/hooks/AdBreakdownModel/columns/initSpecsColumns';
import {
  clearSort,
  getVisualizationColumns,
  resetPagination
} from '#/src/hooks/AdBreakdownModel/utils';
import { buildVisualization } from '#/src/hooks/AdBreakdownModel/visualization/buildVisualization';
import {
  VisualizationConfig,
  visualizationConfigs
} from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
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
  Pagination,
  TimeBucket
} from '#/src/types/AdBreakdownModel';
import type { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { getTimeBucketByRangeType } from '#/src/utils/date/getTimeBucketByRangeType';
import { createColumn } from './utils/columns';
import {
  getVisualizationAxisColumns,
  setVisualizationAxisColumns,
  updateSpecsVisualizationColumnsByBreakdown,
  updateVisualizationAxisColumns
} from './visualization/axisColumns';

export function createModel(
  setValue: Dispatch<SetStateAction<AdBreakdownSpecs>>,
  modelFieldsMap?: ModelFieldsMap
): AdBreakdownModelSetters {
  return {
    setChartType(chartType: ChartType) {
      console.time('setChartType');
      setValue((modelData) => {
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
      console.timeEnd('setChartType');
    },

    setAdsAccountId(adsAccountId: string) {
      console.time('setAdsAccountId');
      setValue((modelData) => ({
        ...modelData,
        pagination: resetPagination(modelData.pagination),
        config: {
          ...modelData.config,
          adsAccountId,
          selectedRows: undefined,
          sort: clearSort(modelData.config),
          filters: []
        }
      }));
      console.timeEnd('setAdsAccountId');
    },

    setDateRange(
      period: AdBreakdownSpecsPeriod | null,
      timeRangeType: TIME_RANGE_TYPE = TIME_RANGE_TYPE.CUSTOM,
      timeBucket?: TimeBucket
    ) {
      console.time('setDateRange');
      setValue((modelData) => {
        const nextModelData = {
          ...modelData,
          pagination: resetPagination(modelData.pagination),
          config: {
            ...modelData.config,
            period,
            timeRangeType,
            selectedRows: undefined
          }
        };

        const dateColumn = getVisualizationColumns(modelData).find(
          (c) => c.propertyName === 'dateStart'
        );

        if (!dateColumn) {
          return nextModelData;
        }

        const finalTimeBucket = timeBucket || getTimeBucketByRangeType(period, timeRangeType);

        const nextModelValue = setVisualizationAxisColumns(
          nextModelData,
          [
            {
              ...dateColumn,
              timeBucket: finalTimeBucket
            }
          ],
          dateColumn.axisAssignment || AxisAssignment.X,
          modelFieldsMap
        );

        return nextModelValue;
      });
      console.timeEnd('setDateRange');
    },

    setBreakdown(breakdown: Breakdown) {
      console.time('setBreakdown');
      setValue((modelData) => {
        const nextColumns = updateSpecsColumnsByBreakdown(
          breakdown,
          modelData.columns.filter(
            (column) =>
              column.propertyName !== breakdown &&
              column.propertyName !== modelData.config.breakdown
          ),
          modelFieldsMap
        );

        const visualizationConfig = visualizationConfigs[
          modelData.config.selectedVisualization
        ] as VisualizationConfig;

        const nextVisualization = updateVisualizationAxisColumns({
          modelData,
          modelFieldsMap,
          visualizationType: modelData.config.selectedVisualization,
          axis: visualizationConfig.breakdownAxis,
          axisColumns: [
            createColumn(breakdown, visualizationConfig.breakdownAxis) as AdBreakdownSpecsColumn,
            ...(getVisualizationAxisColumns(
              modelData.visualization.columns,
              visualizationConfig.breakdownAxis
            ).filter(
              (column) =>
                column.propertyName !== breakdown &&
                column.propertyName !== modelData.config.breakdown
            ) as AdBreakdownSpecsColumn[])
          ]
        });

        nextVisualization.columns = updateSpecsVisualizationColumnsByBreakdown(
          modelData.config.selectedVisualization,
          breakdown,
          nextVisualization.columns,
          modelFieldsMap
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
          visualizations: null
        };
      });
      console.timeEnd('setBreakdown');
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

    setVisualization(visualization: AdBreakdownSpecsVisualization) {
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
      axisColumns:
        | (AdBreakdownSpecsColumn | string)[]
        | ((columns: (AdBreakdownSpecsColumn | string)[]) => (AdBreakdownSpecsColumn | string)[]),
      axis: AxisAssignment,
      visualizationType?: ChartType
    ) {
      console.time('setVisualizationColumns');
      setValue((modelData) =>
        setVisualizationAxisColumns(
          modelData,
          typeof axisColumns === 'function'
            ? axisColumns(getVisualizationAxisColumns(modelData.visualization.columns, axis))
            : axisColumns,
          axis,
          modelFieldsMap,
          visualizationType
        )
      );
      console.timeEnd('setVisualizationColumns');
    }
  };
}
