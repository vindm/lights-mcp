import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { EMPTY_DATA, VisualizationState } from '../types';

export const filterVisualizationDataBySelectedRows = (
  data: AdBreakdownResult,
  state: VisualizationState
): AdBreakdownResult['result'] => {
  return (
    (state.selectedRows
      ? data?.result.filter((datum) =>
          // Filter data by loadedBreakdown present in selectedRows
          state.loadedBreakdown ? state.selectedRows?.includes(datum[state.loadedBreakdown]) : false
        )
      : // If there is no selectedRows
        data?.result) || EMPTY_DATA
  );
};
