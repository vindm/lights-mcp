import { useEffect, useState } from 'react';
import { AdBreakdownResult, useGetQueryResult } from '#/src/api/datamodel';
import prepareDataForVisualization from '#/src/utils/prepareDataForVisualization';
import { ItemVisualized } from './types';
import { ChartType } from '#/src/types/ChartType';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';

type VisualizationState = {
  data: Record<string, any>[];
  keys: string[];
  measurements: string[];
  loadedBreakdown: string;
  includeThumbnail: boolean;
};

const getState = (
  model: AdBreakdownModel,
  type: ChartType,
  queryResult: AdBreakdownResult['result'] = [],
  visualizedItems: ItemVisualized[],
  getKeys?: (state: VisualizationState) => string[]
) => {
  const state = {} as VisualizationState;

  state.includeThumbnail = model.includeThumbnail();
  state.loadedBreakdown = model.modelData.breakdown;
  state.measurements = model.modelData.vizMeasurements[type] || [];

  state.data = prepareDataForVisualization(
    queryResult
      .map((fetched) => {
        const selected = visualizedItems.find(
          (visualizedItem) => visualizedItem.breakDown === fetched[state.loadedBreakdown]
        );

        return selected ? { ...selected, ...fetched } : null;
      })
      .filter(Boolean)
      .sort((a, b) => {
        return visualizedItems.findIndex(
          (visualizedItem) => visualizedItem.breakDown === a.breakDown
        ) >= visualizedItems.findIndex((visualizedItem) => visualizedItem.breakDown === b.breakDown)
          ? 1
          : -1;
      })
  );

  state.keys = getKeys?.(state) || state.measurements || [];

  return state;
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

  const { data: result, isLoading: isDataLoading } = useGetQueryResult(model, type);
  const queryResult = result?.result;

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [state, setState] = useState<VisualizationState>(
    getState(model, type, queryResult, visualizedItems, getKeys)
  );

  useEffect(() => {
    setIsLoading(true);

    if (queryResult && !isModelUpdating && !isDataLoading) {
      const state = getState(model, type, queryResult, visualizedItems, getKeys);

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
