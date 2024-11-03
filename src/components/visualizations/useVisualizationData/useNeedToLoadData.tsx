import { useMemo } from 'react';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { IUseVisualizationDataProps, VisualizationState } from '../types';

export const useNeedToLoadData = (props: {
  initialData: IUseVisualizationDataProps['data'];
  state: VisualizationState;
  model: AdBreakdownModel;
}) => {
  const { initialData, state, model } = props;

  return useMemo(() => {
    return (
      !initialData ||
      !state.visualization?.columns.every((c) =>
        model.modelData.columns.some((cc) => cc.propertyName === c.propertyName)
      )
    );
  }, [initialData, state.visualization?.columns, state.loadedBreakdown, model.modelData.columns]);
};
