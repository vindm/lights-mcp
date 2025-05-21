import { useMemo } from 'react';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { IUseVisualizationDataProps, VisualizationState } from '../types';

export const useNeedToLoadData = (props: {
  initialData: IUseVisualizationDataProps['data'];
  state: VisualizationState;
  model: AdBreakdownModel;
}) => {
  const { initialData, isInitialDataLoading, state, model } = props;

  return useMemo(() => {
    return (
      (!initialData && !isInitialDataLoading) ||
      !state.visualization?.columns.every((c) =>
        model.modelData.columns.some((cc) => cc.propertyName === c.propertyName)
      )
    );
  }, [initialData, isInitialDataLoading, state.visualization?.columns, model.modelData.columns]);
};
