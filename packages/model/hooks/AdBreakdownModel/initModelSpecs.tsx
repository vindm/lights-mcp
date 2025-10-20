import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { initColumns } from '#/packages/model/hooks/AdBreakdownModel/columns/initColumns';
import { initConfig } from '#/packages/model/hooks/AdBreakdownModel/config/initConfig';
import { initVisualization } from '#/packages/model/hooks/AdBreakdownModel/visualization/initVisualization';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { CategorizationReportRules } from '#/packages/report/categorization/types';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import { initLayout } from './initLayout';
import { initPagination } from './initPagination';
import { initSegments } from './initSegments';
import { initSort } from './initSort';

export type InitModelContext = {
  workspace: Workspace;
  modelFieldsMap?: ModelFieldsMap;
  adsAccounts?: AdsAccount[];
  withCompare?: boolean;
  reportType?: ContentItemType;
  categorizationReportRules?: CategorizationReportRules;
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
  initSort(value);
  initSegments(value, context);

  return value as AdBreakdownSpecs;
}
