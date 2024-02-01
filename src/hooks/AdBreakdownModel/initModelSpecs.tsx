import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { Workspace } from '#/src/types/Workspace';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import {
  appendColumn,
  createBaseColumn,
  createInterval,
  createSeriesAxisColumn,
  createXAxisColumn,
  createYAxisColumn
} from './utils';

export function initModelSpecs(
  value?: Partial<AdBreakdownSpecs>,
  workspace?: Workspace
): AdBreakdownSpecs {
  value = { ...(value || {}) };

  initSpecsConfig(value, workspace);
  initSpecsVisualizations(value);
  initSpecsColumns(value);

  return value as AdBreakdownSpecs;
}

const initSpecsConfig = (value: Partial<AdBreakdownSpecs>, workspace?: Workspace) => {
  const config = value.config || (value.config = {} as AdBreakdownSpecs['config']);

  config.breakdown = config.breakdown || Breakdown.AD_NAME;
  config.selectedRows = config.selectedRows || undefined;
  config.selectedVisualization = config.selectedVisualization || (value ? ChartType.BAR : null);

  config.sort = config.sort || [{ propertyName: 'spend', direction: 'DESC' }];
  config.period = config.period || createInterval(14);
  config.filters = config.filters || [];

  config.workspaceId = config.workspaceId || workspace?.id || '';
  config.adsAccountId =
    config.adsAccountId ||
    (workspace && workspace.adsAccount.length > 0 ? workspace?.adsAccount[0].id : undefined);
};

const initSpecsVisualizations = (value: Partial<AdBreakdownSpecs>) => {
  const config = value.config;
  const visualizations =
    value.visualizations || (value.visualizations = {} as AdBreakdownSpecs['visualizations']);

  visualizations[ChartType.BAR] = visualizations[ChartType.BAR] || {
    config: {},
    columns: [
      createYAxisColumn('spend'),
      createYAxisColumn('clicks')
    ] as AdBreakdownSpecs['columns']
  };
  visualizations[ChartType.LINE] = visualizations[ChartType.LINE] || {
    config: {},
    columns: [createYAxisColumn('spend')] as AdBreakdownSpecs['columns']
  };
  visualizations[ChartType.GALLERY] = visualizations[ChartType.GALLERY] || {
    config: {},
    columns: [
      createYAxisColumn('spend'),
      createYAxisColumn('clicks'),
      createYAxisColumn('reach')
    ] as AdBreakdownSpecs['columns']
  };

  (Object.keys(visualizations) as ChartType[]).forEach((viz) => {
    const columns = visualizations[viz].columns;

    if (viz === ChartType.GALLERY) {
      appendColumn(columns, createSeriesAxisColumn('assetType'));
      appendColumn(columns, createSeriesAxisColumn('largeThumbnailUrl'));
    }
    if (viz === ChartType.LINE) {
      appendColumn(columns, createXAxisColumn('dateStart'));
      config?.breakdown && appendColumn(columns, createSeriesAxisColumn(config.breakdown));
    } else {
      config?.breakdown && appendColumn(columns, createXAxisColumn(config.breakdown));
    }

    appendColumn(columns, createSeriesAxisColumn('countAdId'));
    appendColumn(columns, createSeriesAxisColumn('thumbnailUrl'));
  });
};

const initSpecsColumns = (value: Partial<AdBreakdownSpecs>) => {
  const config = value.config;
  const columns =
    value.columns ||
    (value.columns = [
      config?.breakdown && createBaseColumn(config.breakdown),
      createBaseColumn('spend'),
      createBaseColumn('clicks'),
      createBaseColumn('reach')
    ] as AdBreakdownSpecs['columns']);

  appendColumn(columns, createBaseColumn('countAdId'));
  appendColumn(columns, createBaseColumn('thumbnailUrl'));
};
