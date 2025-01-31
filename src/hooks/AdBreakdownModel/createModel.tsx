import { differenceInDays, formatISO, subDays } from 'date-fns';
import type { Dispatch, SetStateAction } from 'react';
import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import type { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldType } from '#/packages/model-field/types/ModelField';
import { VisualizationConfig, visualizationsConfig } from '#/src/config/visualizationsConfig';
import { updateSpecsColumnsByBreakdown } from '#/src/hooks/AdBreakdownModel/columns/initColumns';
import {
  clearSort,
  getVisualizationColumns,
  resetPagination
} from '#/src/hooks/AdBreakdownModel/utils';
import { buildVisualization } from '#/src/hooks/AdBreakdownModel/visualization/buildVisualization';
import { setVisualizationColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/setVisualizationColumns';
import { updateVisualizationColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/updateVisualizationColumns';
import { updateVisualizationColumnsByBreakdown } from '#/src/hooks/AdBreakdownModel/visualization/columns/updateVisualizationColumnsByBreakdown';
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
import { ChartType } from '#/src/types/ChartType';
import { COMPARE_RANGE_TYPE, TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { createComparePeriod } from '#/src/utils/date/createComparePeriod';
import { createPeriod } from '#/src/utils/date/createPeriod';
import { getTimeBucketByRangeType } from '#/src/utils/date/getTimeBucketByRangeType';
import { createColumn } from './utils/columns';
import { getVisualizationAxisColumns } from './visualization/columns/getVisualizationAxisColumns';

export function createModel(
  setValue: Dispatch<SetStateAction<AdBreakdownSpecs>>,
  modelFieldsMap?: ModelFieldsMap,
  opts?: {
    onAccountChange: ({ adsAccountIds }: { adsAccountIds: string[] }) => {
      convertToCurrency?: string;
    };
  }
): AdBreakdownModelSetters {
  return {
    setChartType(chartType: ChartType) {
      setValue((modelData) => {
        const nextVisualizationInput = {
          ...modelData,
          config: {
            ...modelData.config,
            selectedVisualization: chartType
          },
          visualization: {
            ...modelData.visualization,
            config: undefined
          }
        };

        const nextVisualization = buildVisualization(nextVisualizationInput, { modelFieldsMap });

        return {
          ...modelData,
          config: {
            ...modelData.config,
            selectedVisualization: chartType
          },
          visualization: nextVisualization
        };
      });
    },

    setAdsAccountId(adsAccountIds: string[]) {
      const extend = opts?.onAccountChange?.({
        adsAccountIds
      });

      setValue((modelData) => {
        return {
          ...modelData,
          pagination: resetPagination(modelData.pagination),
          config: {
            ...modelData.config,
            adsAccountIds,
            selectedRows: undefined,
            sort: clearSort(modelData.config),
            filters: [],
            ...(extend || {})
          }
        };
      });
    },

    setDateRange(
      period: AdBreakdownSpecsPeriod | null,
      timeRangeType: TIME_RANGE_TYPE | null = TIME_RANGE_TYPE.CUSTOM,
      timeBucket: TimeBucket | null,
      compare: {
        period?: AdBreakdownSpecsPeriod | null;
        timeRangeType?: COMPARE_RANGE_TYPE | null;
      }
    ) {
      setValue((modelData) => {
        const actualPeriod = period || createPeriod(period, timeRangeType);

        const comparePeriod = createComparePeriod(
          actualPeriod,
          compare?.period,
          compare?.timeRangeType
        );

        const nextModelData: AdBreakdownSpecs = {
          ...modelData,
          pagination: resetPagination(modelData.pagination),
          config: {
            ...modelData.config,
            period,
            timeRangeType: timeRangeType || TIME_RANGE_TYPE.CUSTOM,
            comparePeriod,
            compareTimeRangeType: compare?.timeRangeType || null,
            selectedRows: undefined
          }
        };

        const dateColumn = getVisualizationColumns(modelData)?.find(
          (c) => c.propertyName === 'dateStart'
        );

        if (!dateColumn) {
          return nextModelData;
        }

        const finalTimeBucket = timeBucket || getTimeBucketByRangeType(period, timeRangeType);

        const nextModelDataWithUpdatedColumns = setVisualizationColumns(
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

        return nextModelDataWithUpdatedColumns;
      });
    },

    setBreakdown(
      breakdown: Breakdown,
      opts: { allowedColumns: AdBreakdownSpecsColumn['propertyName'][] }
    ) {
      const { allowedColumns } = opts || {};

      setValue((modelData) => {
        const nextColumns = updateSpecsColumnsByBreakdown(
          breakdown,
          modelData.columns
            .filter(
              (column) =>
                column.propertyName !== breakdown &&
                column.propertyName !== modelData.config.breakdown
            )
            .filter(
              (column) =>
                !allowedColumns ||
                modelFieldsMap?.get(column.propertyName)?.fieldType !== ModelFieldType.DIMENSION ||
                allowedColumns.includes(column.propertyName)
            ),
          modelFieldsMap
        );

        const visualizationConfig = visualizationsConfig[
          modelData.config.selectedVisualization
        ] as VisualizationConfig;

        const nextVisualization = updateVisualizationColumns({
          modelData,
          modelFieldsMap,
          visualizationType: modelData.config.selectedVisualization,
          axis: visualizationConfig?.breakdownAxis,
          axisColumns: [
            createColumn(breakdown, visualizationConfig?.breakdownAxis) as AdBreakdownSpecsColumn,
            ...(getVisualizationAxisColumns(
              modelData.visualization?.columns || [],
              visualizationConfig?.breakdownAxis
            ).filter(
              (column) =>
                column.propertyName !== breakdown &&
                column.propertyName !== modelData.config.breakdown
            ) as AdBreakdownSpecsColumn[])
          ]
        });

        nextVisualization.columns = updateVisualizationColumnsByBreakdown(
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
          sort,
          selectedRows: undefined
        }
      }));
    },

    setLayout(layout) {
      setValue((modelData) => ({
        ...modelData,
        layout: {
          mode: layout.mode || layout.layoutMode,
          chartSize: layout.chartSize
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

    setTableColumns(columns: AdBreakdownSpecsColumn[]) {
      setValue((modelData) => {
        // When setting columns, make sure that all visualization columns are included,
        // and that the columns are unique
        const nextColumns = [...columns, ...(modelData.visualization?.columns || [])].filter(
          (column, index, self) =>
            index === self.findIndex((t) => t.propertyName === column.propertyName)
        );

        console.log('nextColumns', nextColumns);

        return {
          ...modelData,
          columns: nextColumns
        };
      });
    },

    addTableColumns(propertyNames: string[]) {
      setValue((modelData) => {
        const existingColumnNames = new Set(modelData.columns.map((col) => col.propertyName));
        const uniqueNewColumnNames = propertyNames.filter(
          (propertyName) => !existingColumnNames.has(propertyName)
        );

        return {
          ...modelData,
          columns: [
            ...modelData.columns,
            ...uniqueNewColumnNames.map((propertyName) => {
              return { propertyName, name: null, aggregationType: null, timeBucket: null };
            })
          ]
        };
      });
    },

    removeTableColumns(propertyNames: string[]) {
      setValue((modelData) => ({
        ...modelData,
        columns: modelData.columns.filter((column) => !propertyNames.includes(column.propertyName))
      }));
    },

    setVisualization(visualization: AdBreakdownSpecsVisualization) {
      setValue((modelData) => ({
        ...modelData,
        visualization: visualization
      }));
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
      setValue((modelData) =>
        setVisualizationColumns(
          modelData,
          typeof axisColumns === 'function'
            ? axisColumns(getVisualizationAxisColumns(modelData.visualization.columns, axis))
            : axisColumns,
          axis,
          modelFieldsMap,
          visualizationType
        )
      );
    },

    setVisualizationYColumns(propertyNames: string[]) {
      setValue((modelData) => {
        return setVisualizationColumns(modelData, propertyNames, AxisAssignment.Y, modelFieldsMap);
      });
    },

    setConvertToCurrency(convertToCurrency: string) {
      setValue((modelData) => ({
        ...modelData,
        config: {
          ...modelData.config,
          convertToCurrency
        }
      }));
    },

    revertToState(previousState: AdBreakdownSpecs) {
      setValue(previousState);
    }
  };
}
