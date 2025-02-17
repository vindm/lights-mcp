import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import { initColumns } from '#/src/hooks/AdBreakdownModel/columns/initColumns';
import { initConfig } from '#/src/hooks/AdBreakdownModel/config/initConfig';
import { initVisualization } from '#/src/hooks/AdBreakdownModel/visualization/initVisualization';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsLayoutMode,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';

export type InitModelContext = {
  workspace: Workspace;
  modelFieldsMap?: ModelFieldsMap;
  adsAccounts?: AdsAccount[];
  withCompare?: boolean;
  withMultipleBreakdowns?: boolean;
};

export function initModelSpecs(
  value: Partial<AdBreakdownSpecs>,
  context: InitModelContext
): AdBreakdownSpecs {
  value = structuredClone(value || {});

  initPagination(value, context);
  initConfig(value, context);
  initVisualization(value, context);
  initColumns(value, context);
  initLayout(value, context);

  if (
    value.config.sort === null ||
    value.columns?.every((col) => col.propertyName !== value.config?.sort[0]?.propertyName)
  ) {
    const firstColName = value.visualization?.columns.find(
      (col) => col.axisAssignment === AxisAssignment.Y
    )?.propertyName;

    if (firstColName) {
      value.config.sort = [
        {
          propertyName: firstColName,
          direction: 'DESC'
        }
      ];
    }
  }

  return value as AdBreakdownSpecs;
}

const initPagination = (value: Partial<AdBreakdownSpecs>, context: InitModelContext) => {
  value.pagination = {
    pageSize: 20,
    pageNumber: 0
  };
};

const initLayout = (value: Partial<AdBreakdownSpecs>, context: InitModelContext) => {
  const layout = value.layout || (value.layout = {} as AdBreakdownSpecs['layout']);

  if (!layout.mode) {
    layout.mode = AdBreakdownSpecsLayoutMode.FULL;
  }

  if (
    (typeof layout.chartSize === 'undefined' || layout.chartSize === 20) &&
    layout.mode === AdBreakdownSpecsLayoutMode.FULL
  ) {
    layout.chartSize = 420;
  }
};
