import { CalendarDate } from '@internationalized/date';
import type { Dispatch, SetStateAction } from 'react';
import { MetricPreset } from '#/packages/metrics-presets/types';
import { setAdsAccountId } from '#/packages/model/hooks/AdBreakdownModel/api/setAdsAccountId';
import { setBreakdown } from '#/packages/model/hooks/AdBreakdownModel/api/setBreakdown';
import { setChartType } from '#/packages/model/hooks/AdBreakdownModel/api/setChartType';
import { setDateRange } from '#/packages/model/hooks/AdBreakdownModel/api/setDateRange';
import { setTimeBucket } from '#/packages/model/hooks/AdBreakdownModel/api/setTimeBucket';
import {
  resetModelFilters,
  resetModelGalleryThumbnails,
  resetModelPagination,
  resetModelSegments,
  resetModelSelectedRows,
  resetModelSort
} from '#/packages/model/hooks/AdBreakdownModel/utils';
import { setVisualizationColumns } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/setVisualizationColumns';
import {
  AdBreakdownModelSetters,
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AdBreakdownSpecsFilter,
  AdBreakdownSpecsPeriod,
  AdBreakdownSpecsSegment,
  AdBreakdownSpecsSort,
  AdBreakdownSpecsVisualization,
  AxisAssignment,
  Pagination,
  TimeBucket
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { CUSTOM_LAST_UNIT } from '#/packages/model/types/CustomLastUnitType';
import { COMPARE_RANGE_TYPE, TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import type { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { setMetricPreset } from '#/src/hooks/AdBreakdownModel/api/setMetricPreset';
import { getVisualizationAxisColumns } from './visualization/columns/getVisualizationAxisColumns';

type Action = AdBreakdownSpecs | ((modelData: AdBreakdownSpecs) => AdBreakdownSpecs);

export function createModel(
  setValue: Dispatch<SetStateAction<AdBreakdownSpecs>>,
  modelFieldsMap?: ModelFieldsMap,
  opts?: {
    onAccountChange: ({ adsAccountIds }: { adsAccountIds: string[] }) => {
      convertToCurrency?: string;
    };
  }
): AdBreakdownModelSetters {
  const onAccountChange = opts?.onAccountChange;

  const exec = (...actions: Action[]) => {
    setValue((modelData) =>
      actions.reduce(
        (acc, action) => (typeof action === 'function' ? action(acc) : action) as AdBreakdownSpecs,
        modelData
      )
    );
  };

  return {
    setChartType(chartType: ChartType) {
      exec((modelData) => setChartType(modelData, chartType, { modelFieldsMap }));
    },

    setAdsAccountId(adsAccountIds: string[]) {
      exec(
        resetModelPagination,
        resetModelSort,
        resetModelSelectedRows,
        (modelData) => resetModelFilters(modelData, modelFieldsMap),
        (modelData) => resetModelSegments(modelData),
        (modelData) => setAdsAccountId(modelData, adsAccountIds, { onAccountChange })
      );
    },

    setDateRange(
      period: AdBreakdownSpecsPeriod | null,
      timeRangeType: TIME_RANGE_TYPE | null = TIME_RANGE_TYPE.CUSTOM,
      timeBucket: TimeBucket | null,
      compare?: {
        period?: AdBreakdownSpecsPeriod | null;
        timeRangeType?: COMPARE_RANGE_TYPE | null;
      },
      customLast?: { n: number; unit: CUSTOM_LAST_UNIT },
      customSince?: { start: CalendarDate }
    ) {
      exec(resetModelSelectedRows, (modelData) => {
        const value = {
          period,
          timeRangeType,
          timeBucket,
          compare,
          customLast,
          customSince
        };

        return setDateRange(modelData, value, { modelFieldsMap });
      });
    },

    setTimeBucket(timeBucket: TimeBucket | null) {
      exec((modelData) => setTimeBucket(modelData, timeBucket, { modelFieldsMap }));
    },

    setBreakdown(
      breakdown: Breakdown | Breakdown[],
      opts: {
        allowedColumns?: AdBreakdownSpecsColumn['propertyName'][];
        modelFieldsMap?: ModelFieldsMap;
      }
    ) {
      exec(
        resetModelPagination,
        resetModelSelectedRows,
        resetModelSort,
        (modelData) =>
          resetModelGalleryThumbnails(modelData, opts?.modelFieldsMap || modelFieldsMap, breakdown),
        (modelData) =>
          setBreakdown(modelData, breakdown, {
            modelFieldsMap: opts?.modelFieldsMap || modelFieldsMap,
            allowedColumns: opts?.allowedColumns
          })
      );
    },

    setFilters(filters: AdBreakdownSpecsFilter[]) {
      exec(resetModelPagination, resetModelSelectedRows, (modelData) => {
        return {
          ...modelData,
          config: {
            ...modelData.config,
            filters
          }
        };
      });
    },

    setPagination(pagination: Pagination | ((pagination?: Pagination) => Pagination)) {
      exec((modelData) => {
        return {
          ...modelData,
          pagination:
            typeof pagination === 'function' ? pagination(modelData.pagination) : pagination
        };
      });
    },

    setSorting(sort: AdBreakdownSpecsSort[]) {
      exec(resetModelSelectedRows, (modelData) => {
        return {
          ...modelData,
          config: {
            ...modelData.config,
            sort
          }
        };
      });
    },

    setLayout(layout) {
      exec((modelData) => {
        return {
          ...modelData,
          layout: {
            mode: layout.mode || layout.layoutMode,
            chartSize: layout.chartSize
          }
        };
      });
    },

    setSelectedRows(items: string[]) {
      exec((modelData) => {
        return {
          ...modelData,
          config: {
            ...modelData.config,
            selectedRows: items
          }
        };
      });
    },

    setColumns(columns: AdBreakdownSpecsColumn[]) {
      exec((modelData) => {
        return {
          ...modelData,
          config: {
            ...modelData.config,
            metricPreset: null
          },
          columns
        };
      });
    },

    setTableColumns(columns: AdBreakdownSpecsColumn[]) {
      exec((modelData) => {
        // When setting columns, make sure that all visualization columns are included,
        // and that the columns are unique
        const nextColumns = [...columns, ...(modelData.visualization?.columns || [])].filter(
          (column, index, self) =>
            index === self.findIndex((t) => t.propertyName === column.propertyName)
        );

        return {
          ...modelData,
          columns: nextColumns
        };
      });
    },

    addTableColumns(propertyNames: string[]) {
      exec((modelData) => {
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
      exec((modelData) => {
        return {
          ...modelData,
          columns: modelData.columns.filter(
            (column) => !propertyNames.includes(column.propertyName)
          )
        };
      });
    },

    setVisualization(visualization: AdBreakdownSpecsVisualization) {
      exec((modelData) => {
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
      exec((modelData) => {
        visualizationType || (visualizationType = modelData.config.selectedVisualization);

        return {
          ...modelData,
          visualization: {
            ...modelData.visualization,
            config:
              typeof config === 'function' ? config(modelData.visualization?.config || {}) : config
          }
        } as AdBreakdownSpecs;
      });
    },

    setVisualizationColumns(
      axisColumns:
        | (AdBreakdownSpecsColumn | string)[]
        | ((columns: (AdBreakdownSpecsColumn | string)[]) => (AdBreakdownSpecsColumn | string)[]),
      axis: AxisAssignment,
      visualizationType?: ChartType
    ) {
      exec((modelData) => {
        return setVisualizationColumns(
          modelData,
          {
            axisColumns:
              typeof axisColumns === 'function'
                ? axisColumns(getVisualizationAxisColumns(modelData.visualization.columns, axis))
                : axisColumns,
            axis
          },
          { modelFieldsMap, visualizationType }
        );
      });
    },

    setVisualizationYColumns(propertyNames: string[]) {
      exec((modelData) => {
        return setVisualizationColumns(
          modelData,
          { axisColumns: propertyNames, axis: AxisAssignment.Y },
          { modelFieldsMap }
        );
      });
    },

    setConvertToCurrency(convertToCurrency: string) {
      exec((modelData) => {
        return {
          ...modelData,
          config: {
            ...modelData.config,
            convertToCurrency
          }
        };
      });
    },

    setMetricPreset(metricPreset: MetricPreset) {
      exec((modelData) =>
        setMetricPreset(
          metricPreset,
          modelData,
          { axisColumns: metricPreset?.metrics, axis: AxisAssignment.Y },
          { modelFieldsMap }
        )
      );
    },

    setCategorizationSegments(segments: AdBreakdownSpecsSegment[]) {
      exec((modelData) => {
        return {
          ...modelData,
          segments
        };
      });
    },

    setActiveTab(tab: number) {
      if (tab < 0 || tab > 4) {
        throw new Error('Invalid tab');
      }

      exec((modelData) => {
        return {
          ...modelData,
          config: {
            ...modelData.config,
            activeTab: tab
          }
        };
      });
    },

    revertToState(previousState: AdBreakdownSpecs) {
      exec(previousState);
    }
  };
}
