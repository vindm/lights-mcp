import { useEffect, useState } from 'react';
import { AdBreakdownResult, useGetQueryResult } from '#/src/api/datamodel';
import { AdBreakdownModel } from '#/src/hooks/AdBreakdownModel';
import prepareDataForVisualization from '#/src/utils/prepareDataForVisualization';
import { ItemVisualized } from './types';
import { ChartType } from '#/src/types/ChartType';

type VisualizationState = {
  data: Record<string, any>[];
  keys: string[];
  measurements: string[];
  loadedBreakdown: string;
  includeThumbnail: boolean;
};

export const useVisualizationQueryResult = (props: {
  type: ChartType;
  model: AdBreakdownModel;
  isModelUpdating?: boolean;
  visualizedItems: ItemVisualized[];
  getKeys?: (state: VisualizationState) => string[];
}): VisualizationState & {
  isLoading: boolean;
  result?: AdBreakdownResult;
} => {
  const { type, model, isModelUpdating, visualizedItems, getKeys } = props;
  const modelData = model.modelData;

  const { data: result, isLoading: isDataLoading } = useGetQueryResult(model, type);
  const queryResult = result?.result;

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [state, setState] = useState<VisualizationState>({
    data: [],
    keys: [],
    measurements: [],
    loadedBreakdown: modelData.breakdown,
    includeThumbnail: model.includeThumbnail()
  });

  useEffect(() => {
    setIsLoading(true);

    if (queryResult && !isModelUpdating && !isDataLoading) {
      const state = {} as VisualizationState;

      state.loadedBreakdown = model.modelData.breakdown;
      state.measurements = model.modelData.vizMeasurements[type];
      state.includeThumbnail = model.includeThumbnail();

      state.data = prepareDataForVisualization(
        queryResult
          .map((fetched) => {
            const selected = visualizedItems.find(
              (selected) => selected.breakDown === fetched[state.loadedBreakdown]
            );

            return selected ? { ...selected, ...fetched } : null;
          })
          .filter(Boolean)
      );

      state.keys = getKeys?.(state) || state.measurements;

      setState(state);
      setIsLoading(false);
    }
  }, [queryResult, isModelUpdating, isDataLoading, visualizedItems]);

  return {
    ...state,
    isLoading: isLoading || isDataLoading,
    result
  };
};
