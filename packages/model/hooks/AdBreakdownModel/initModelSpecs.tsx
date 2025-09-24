import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { initColumns } from '#/packages/model/hooks/AdBreakdownModel/columns/initColumns';
import { initConfig } from '#/packages/model/hooks/AdBreakdownModel/config/initConfig';
import { initVisualization } from '#/packages/model/hooks/AdBreakdownModel/visualization/initVisualization';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsLayoutMode,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { DEFAULT_SEGMENTS } from '#/packages/report/categorization/const';
import type { Workspace } from '#/packages/workspace/types/Workspace';

export type InitModelContext = {
  workspace: Workspace;
  modelFieldsMap?: ModelFieldsMap;
  adsAccounts?: AdsAccount[];
  withCompare?: boolean;
  reportType?: ContentItemType;
};

export function initModelSpecs(
  value: Partial<AdBreakdownSpecs>,
  context?: InitModelContext
): AdBreakdownSpecs {
  value = structuredClone(value || {});

  initPagination(value);
  initConfig(value, context);
  initVisualization(value, context);
  initColumns(value, context);
  initLayout(value, context);

  if (
    value?.config?.sort === null ||
    value.columns?.every((col) => col.propertyName !== value?.config?.sort?.[0]?.propertyName)
  ) {
    const firstColName =
      value.visualization?.columns.find((col) => col.axisAssignment === AxisAssignment.Y)
        ?.propertyName || value.columns?.[0]?.propertyName;

    if (firstColName && value?.config) {
      value.config.sort = [
        {
          propertyName: firstColName,
          direction: 'DESC'
        }
      ];
    }
  }

  if (context?.reportType === ContentItemType.CATEGORIZATION_REPORT) {
    value.segments = value.segments?.length ? value.segments : DEFAULT_SEGMENTS;
  }

  return value as AdBreakdownSpecs;
}

export const DEFAULT_PAGINATION = {
  pageSize: 20,
  pageNumber: 0
};

const initPagination = (value: Partial<AdBreakdownSpecs>) => {
  value.pagination = DEFAULT_PAGINATION;
};

const initLayout = (value: Partial<AdBreakdownSpecs>, _context?: InitModelContext) => {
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
