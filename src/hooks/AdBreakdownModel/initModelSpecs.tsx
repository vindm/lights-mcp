import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFields';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import { initColumns } from '#/src/hooks/AdBreakdownModel/columns/initColumns';
import { initConfig } from '#/src/hooks/AdBreakdownModel/config/initConfig';
import { initVisualization } from '#/src/hooks/AdBreakdownModel/visualization/initVisualization';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export type InitModelContext = {
  workspace: Workspace;
  adsAccount: AdsAccount | undefined;
  modelFieldsMap?: ModelFieldsMap;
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

  return value as AdBreakdownSpecs;
}

const initPagination = (value: Partial<AdBreakdownSpecs>, context: InitModelContext) => {
  value.pagination = {
    pageSize: 20,
    pageNumber: 0
  };
};
