import { Dispatch, SetStateAction, useCallback, useMemo } from 'react';
import { getAxisColumns } from '#/src/hooks/AdBreakdownModel/utils/axisColumns';
import {
  AdBreakdownModel,
  AdBreakdownModelSetters,
  AdBreakdownSpecs,
  AxisAssignment,
  Pagination
} from '#/src/types/AdBreakdownModel';
import type { ChartType } from '#/src/types/ChartType';
import type { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';
import { createModel } from './createModel';
import { compileDynamicResultRequestBody, shouldIncludeThumbnail } from './utils';

export const useModel = (props: {
  id: ContentItem['id'] | ContentItemPublicKey;
  value: AdBreakdownSpecs;
  setValue: Dispatch<SetStateAction<AdBreakdownSpecs>>;
}): AdBreakdownModel => {
  const { id, value, setValue } = props;

  const model = useMemo<AdBreakdownModelSetters>(() => createModel(setValue), [setValue]);

  const includeThumbnail = () => shouldIncludeThumbnail(value.config.breakdown);

  const getModelAxisColumns = (axis: AxisAssignment, viz?: ChartType) =>
    getAxisColumns(value.visualizations[viz || value.config.selectedVisualization].columns, axis);

  const compileModelDynamicResultRequestBody = (viz: ChartType, pagination: Pagination) =>
    compileDynamicResultRequestBody(value, viz, pagination);

  return useMemo<AdBreakdownModel>(
    () => ({
      id,
      modelData: value,
      ...model,

      includeThumbnail,
      getAxisColumns: getModelAxisColumns,
      compileDynamicResultRequestBody: compileModelDynamicResultRequestBody
    }),
    [id, value, model]
  );
};
