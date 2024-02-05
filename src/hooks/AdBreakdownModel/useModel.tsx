import { Dispatch, SetStateAction, useCallback, useMemo } from 'react';
import type { ChartType } from '#/src/types/ChartType';
import type { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';
import {
  AdBreakdownModel,
  AdBreakdownModelSetters,
  AdBreakdownSpecs,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { getAxisColumns } from '#/src/hooks/AdBreakdownModel/utils/axisColumns';
import { shouldIncludeThumbnail } from './utils';
import { createModel } from './createModel';

export const useModel = (props: {
  id: ContentItem['id'] | ContentItemPublicKey;
  value: AdBreakdownSpecs;
  setValue: Dispatch<SetStateAction<AdBreakdownSpecs>>;
}) => {
  const { id, value, setValue } = props;

  const model = useMemo<AdBreakdownModelSetters>(() => createModel(setValue), [setValue]);

  const includeThumbnail = useCallback(
    () => shouldIncludeThumbnail(value.config.breakdown),
    [value.config.breakdown]
  );

  const getModelAxisColumns = useCallback(
    (axis: AxisAssignment, viz?: ChartType) =>
      getAxisColumns(value.visualizations[viz || value.config.selectedVisualization].columns, axis),
    [value.visualizations, value.config.selectedVisualization]
  );

  return useMemo<AdBreakdownModel>(
    () => ({
      id,
      modelData: value,
      ...model,

      includeThumbnail,
      getAxisColumns: getModelAxisColumns
    }),
    [id, value, model, getModelAxisColumns, includeThumbnail]
  );
};
