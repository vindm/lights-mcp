import type { AdBreakdownSpecs, AdBreakdownSpecsSort } from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import type { Workspace } from '#/src/types/Workspace';
import { createInterval } from '#/src/utils/date/createInterval';
import { compileVisualizationColumns } from './utils';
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

  initSpecsConfig(value, workspace);
  initSpecsVisualizations(value);
  initSpecsColumns(value);

  return value as AdBreakdownSpecs;
}

export const modelDefaultSort: AdBreakdownSpecsSort[] = [
  { propertyName: 'spend', direction: 'DESC' }
];

const initSpecsConfig = (value: Partial<AdBreakdownSpecs>, workspace?: Workspace) => {
  const config = value.config || (value.config = {} as AdBreakdownSpecs['config']);

  config.breakdown = config.breakdown || Breakdown.AD_NAME;
  config.selectedRows = config.selectedRows || undefined;
  config.selectedVisualization = config.selectedVisualization || (value ? ChartType.BAR : null);

  config.sort = config.sort || modelDefaultSort;
  config.period = config.period || createInterval(14);
  config.filters = config.filters || [];

  const adsAccountId = workspace?.adsAccount
    ? workspace?.adsAccount.find((adsAccount) => adsAccount.id === config.adsAccountId)?.id
    : config.adsAccountId;

  config.adsAccountId =
    adsAccountId || (workspace?.adsAccount.length ? workspace.adsAccount[0].id : undefined);
};

const initSpecsVisualizations = (value: Partial<AdBreakdownSpecs>) => {
  const config = value.config;
  const visualizations =
    value.visualizations || (value.visualizations = {} as AdBreakdownSpecs['visualizations']);

  visualizations[ChartType.BAR] = visualizations[ChartType.BAR] || {
    config: {},
    columns: ['spend', 'clicks'].map(createYAxisColumn)
  };
  visualizations[ChartType.LINE] = visualizations[ChartType.LINE] || {
    config: {},
    columns: ['spend'].map(createYAxisColumn)
  };
  visualizations[ChartType.GALLERY] = visualizations[ChartType.GALLERY] || {
    config: {},
    columns: ['spend', 'clicks', 'reach'].map(createYAxisColumn)
  };

  (Object.keys(visualizations) as ChartType[]).forEach((viz) => {
    const columns = visualizations[viz].columns;

    if (viz === ChartType.LINE) {
      appendColumn(columns, createXAxisColumn('dateStart'));
      config?.breakdown && appendColumn(columns, createSeriesAxisColumn(config.breakdown));
    } else {
      config?.breakdown && appendColumn(columns, createXAxisColumn(config.breakdown));
    }

    ['countAdId'].forEach((field) => {
      appendColumn(columns, createSeriesAxisColumn(field));
    });

    visualizations[viz].columns = compileVisualizationColumns(columns, viz, config?.breakdown);
  });
};

const initSpecsColumns = (value: Partial<AdBreakdownSpecs>) => {
  const config = value.config;
  const columns =
    value.columns ||
    (value.columns = [config?.breakdown, 'spend', 'clicks', 'reach']
      .filter(Boolean)
      .map((field) => createBaseColumn(field || '')));

  if (config?.selectedVisualization) {
    value.visualizations?.[config.selectedVisualization]?.columns
      .filter((column) => column.axisAssignment === AxisAssignment.Y)
      .forEach((field) => {
        appendColumn(columns, createBaseColumn(field));
      });
  }

  ['countAdId'].forEach((field) => {
    appendColumn(columns, createBaseColumn(field));
  });

  value.columns = compileVisualizationColumns(columns, ChartType.TABLE, config?.breakdown);
};
