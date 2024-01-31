import { Dispatch, SetStateAction, useMemo } from 'react';
import type { ChartType } from '#/src/types/ChartType';
import type { ContentItem } from '#/src/types/ContentItem';
import type {
  AdBreakdownModel,
  AdBreakdownModelSetters,
  AdBreakdownSpecs,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { createModel } from './createModel';
import { getAxisColumns, shouldIncludeThumbnail } from '#/src/hooks/AdBreakdownModel/utils';

export const useModel = (props: {
  id: ContentItem['id'];
  value: AdBreakdownSpecs;
  setValue: Dispatch<SetStateAction<AdBreakdownSpecs>>;
}) => {
  const { id, value, setValue } = props;

  const model = useMemo<AdBreakdownModelSetters>(() => createModel(setValue), [setValue]);

  return useMemo<AdBreakdownModel>(
    () => ({
      id,
      modelData: value,
      ...model,

      includeThumbnail() {
        return shouldIncludeThumbnail(value.config.breakdown);
      },
      getAxisColumns(axis: AxisAssignment, viz?: ChartType) {
        return getAxisColumns(
          value.visualizations[viz || value.config.selectedVisualization].columns,
          axis
        );
      }
    }),
    [id, value, model]
  );
};
