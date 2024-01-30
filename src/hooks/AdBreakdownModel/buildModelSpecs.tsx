import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { Workspace } from '#/src/types/Workspace';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { appendColumn, createColumn, createInterval, createVisualizationColumn } from './utils';

export function buildModelSpecs(
  value?: Partial<AdBreakdownSpecs>,
  workspace?: Workspace
): AdBreakdownSpecs {
  const initValue = value || {};

  const config = prepareConfig(value, workspace);
  const visualizations = (initValue.visualizations || {}) as AdBreakdownSpecs['visualizations'];

  const columns = ((initValue.columns || []) as AdBreakdownSpecs['columns']).filter(
    (column) => column.propertyName !== config.breakdown
  );

  config.breakdown && columns.unshift(createColumn(config.breakdown));
  appendColumn(columns, createColumn('thumbnailUrl'));
  appendColumn(columns, createColumn('countAdId'));

  (Object.keys(visualizations) as ChartType[]).forEach((viz) => {
    const columns = visualizations[viz].columns;

    appendColumn(columns, createVisualizationColumn('thumbnailUrl'));
    appendColumn(columns, createVisualizationColumn('countAdId'));
  });

  return {
    config,
    columns,
    visualizations
  };
}

const prepareConfig = (
  value?: Partial<AdBreakdownSpecs>,
  workspace?: Workspace
): AdBreakdownSpecs['config'] => {
  const config = (value?.config || {}) as AdBreakdownSpecs['config'];

  config.period = config.period || createInterval(14);
  config.breakdown = config.breakdown || Breakdown.AD_NAME;
  config.filters = config.filters || [];
  config.sort = config.sort || [{ field: 'spend', direction: 'DESC' }];
  config.selectedVisualization = config.selectedVisualization || (value ? ChartType.BAR : null);
  config.workspaceId = config.workspaceId || workspace?.id || '';
  config.adsAccountId =
    config.adsAccountId ||
    (workspace && workspace.adsAccount.length > 0 ? workspace?.adsAccount[0].id : undefined);

  return config;
};
