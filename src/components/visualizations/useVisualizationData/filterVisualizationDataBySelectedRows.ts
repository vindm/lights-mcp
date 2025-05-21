import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { buildDataAxisKey } from '#/src/components/visualizations/utils';
import { EMPTY_DATA, VisualizationState } from '../types';

export const filterVisualizationDataBySelectedRows = (
  data: AdBreakdownResult,
  state: VisualizationState
): AdBreakdownResult['result'] => {
  return (
    (state.selectedRows
      ? data?.result.filter((datum) =>
          // Filter data by loadedBreakdowns present in selectedRows
          state.loadedBreakdowns
            ? state.selectedRows?.includes(buildDataAxisKey(datum, state.loadedBreakdowns))
            : false
        )
      : // If there is no selectedRows
        data?.result) || EMPTY_DATA
  );
};
