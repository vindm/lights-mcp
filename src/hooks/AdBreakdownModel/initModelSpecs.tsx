import { initSpecsColumns } from '#/src/hooks/AdBreakdownModel/columns/initSpecsColumns';
import { initSpecsConfig } from '#/src/hooks/AdBreakdownModel/config/initSpecsConfig';
import { initSpecsVisualizations } from '#/src/hooks/AdBreakdownModel/visualization/initSpecsVisualizations';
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
  console.time('initModelSpecs');
  value = structuredClone(value || {});

  initPagination(value, context);
  initSpecsConfig(value, context);
  initSpecsVisualizations(value, context);
  initSpecsColumns(value, context);

  console.timeEnd('initModelSpecs');
  return value as AdBreakdownSpecs;
}

const initPagination = (value: Partial<AdBreakdownSpecs>, context: InitModelContext) => {
  value.pagination = {
    pageSize: 20,
    pageNumber: 0
  };
};
