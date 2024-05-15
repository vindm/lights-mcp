import { getVisualizationColumns } from '#/src/hooks/AdBreakdownModel/utils';
import type {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AdBreakdownSpecsSort
} from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import type { Workspace } from '#/src/types/Workspace';
import { getTimeBucketByRangeType } from '#/src/utils/date/getTimeBucketByRangeType';
import {
  appendColumn,
  createBaseColumn,
  createSeriesAxisColumn,
  createXAxisColumn,
  createYAxisColumn
} from './utils/columns';

export function initModelSpecs(
  value?: Partial<AdBreakdownSpecs>,
  workspace?: Workspace
): AdBreakdownSpecs {
  value = structuredClone(value || {});

  initPagination(value);
  initSpecsConfig(value, workspace);
  initSpecsVisualizations(value);
  initSpecsColumns(value);

  return value as AdBreakdownSpecs;
}

export const modelDefaultSort: AdBreakdownSpecsSort[] = [
  { propertyName: 'spend', direction: 'DESC' }
];

const initPagination = (value: Partial<AdBreakdownSpecs>) => {
  value.pagination = {
    pageSize: 20,
    pageNumber: 0
  };
};

const initSpecsConfig = (value: Partial<AdBreakdownSpecs>, workspace?: Workspace) => {
  const config = value.config || (value.config = {} as AdBreakdownSpecs['config']);

  config.breakdown = config.breakdown || Breakdown.AD_NAME;
  config.selectedRows = config.selectedRows || undefined;
  config.selectedVisualization = config.selectedVisualization || (value ? ChartType.BAR : null);

  config.filters = config.filters || [];
  config.sort = config.sort || modelDefaultSort;

  if (!config.period && !config.timeRangeType) {
    config.timeRangeType = TIME_RANGE_TYPE.LAST_14_DAYS;
    config.period = null;
  } else {
    config.timeRangeType = config.timeRangeType || TIME_RANGE_TYPE.CUSTOM;
    config.period = config.timeRangeType === TIME_RANGE_TYPE.CUSTOM ? config.period : null;
  }

  const adsAccountId = workspace?.adsAccount
    ? workspace?.adsAccount.find((adsAccount) => adsAccount.id === config.adsAccountId)?.id
    : config.adsAccountId;

  config.adsAccountId =
    adsAccountId || (workspace?.adsAccount.length ? workspace.adsAccount[0].id : undefined);
};

const initSpecsVisualizations = (value: Partial<AdBreakdownSpecs>) => {
  const visualizations =
    value.visualizations || (value.visualizations = {} as AdBreakdownSpecs['visualizations']);

  visualizations['common'] = visualizations['common'] || {
    config: {},
    columns: ['spend', 'clicks', 'reach'].map(createYAxisColumn)
  };

  // visualizations[ChartType.BAR] = visualizations[ChartType.BAR] || {
  //   config: {},
  //   columns: ['spend', 'clicks'].map(createYAxisColumn)
  // };
  // visualizations[ChartType.BAR_STACKED] = visualizations[ChartType.BAR_STACKED] || {
  //   config: {},
  //   columns: ['spend', 'clicks'].map(createYAxisColumn)
  // };
  // visualizations[ChartType.LINE] = visualizations[ChartType.LINE] || {
  //   config: {},
  //   columns: ['spend'].map(createYAxisColumn)
  // };
  // visualizations[ChartType.GALLERY] = visualizations[ChartType.GALLERY] || {
  //   config: {},
  //   columns: ['spend', 'clicks', 'reach'].map(createYAxisColumn)
  // };
  // visualizations[ChartType.AREA] = visualizations[ChartType.AREA] || {
  //   config: {},
  //   columns: ['spend'].map(createYAxisColumn)
  // };
  // (Object.keys(visualizations) as ChartType[]).forEach((viz) => {
  //   const columns = getVisualizationColumns(value as AdBreakdownSpecs, viz);
  //
  //   if (viz === ChartType.LINE || viz === ChartType.AREA) {
  //     appendColumn(columns, createXAxisColumn('dateStart'));
  //     config?.breakdown && appendColumn(columns, createSeriesAxisColumn(config.breakdown));
  //   } else {
  //     config?.breakdown && appendColumn(columns, createXAxisColumn(config.breakdown));
  //   }
  //
  //   ['countAdId'].forEach((field) => {
  //     appendColumn(columns, createSeriesAxisColumn(field));
  //   });
  //
  //   visualizations[viz].columns = compileVisualizationColumns(columns, viz, config?.breakdown);
  // });
  // (Object.keys(visualizations) as ChartType[]).forEach((viz) => {
  //   const columns = visualizations[viz].columns;
  //
  //   if (viz === ChartType.LINE) {
  //     appendColumn(
  //       columns,
  //       createXAxisColumn({
  //         propertyName: 'dateStart',
  //         timeBucket: getTimeBucketByRangeType(config?.period, config?.timeRangeType)
  //       })
  //     );
  //     config?.breakdown && appendColumn(columns, createSeriesAxisColumn(config.breakdown));
  //   } else {
  //     config?.breakdown && appendColumn(columns, createXAxisColumn(config.breakdown));
  //   }
  //
  //   ['countAdId'].forEach((field) => {
  //     appendColumn(columns, createSeriesAxisColumn(field));
  //   });
  //
  //   visualizations[viz].columns = compileVisualizationColumns(columns, viz, config?.breakdown);
  // });
};

const initSpecsColumns = (value: Partial<AdBreakdownSpecs>) => {
  const config = value.config;
  const columns =
    value.columns ||
    (value.columns = [config?.breakdown, 'spend', 'clicks', 'reach']
      .filter(Boolean)
      .map((field) => createBaseColumn(field || '')) as AdBreakdownSpecsColumn[]);

  if (config?.selectedVisualization) {
    getVisualizationColumns(value as AdBreakdownSpecs)
      .filter((column) => column.axisAssignment === AxisAssignment.Y)
      .forEach((field) => {
        appendColumn(columns, createBaseColumn(field));
      });
  }
};
