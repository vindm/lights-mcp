import { initColumns } from '#/src/hooks/AdBreakdownModel/columns/initColumns';
import { initConfig } from '#/src/hooks/AdBreakdownModel/config/initConfig';
import { initVisualization } from '#/src/hooks/AdBreakdownModel/visualization/initVisualization';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { Workspace } from '#/src/types/Workspace';

export type InitModelContext = {
  workspace: Workspace;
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
