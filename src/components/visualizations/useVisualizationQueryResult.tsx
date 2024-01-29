import { useEffect, useState } from 'react';
import prepareDataForVisualization from '#/src/utils/prepareDataForVisualization';
import { ChartType } from '#/src/types/ChartType';
import { AdBreakdownModel, AdBreakdownStatsVisualization } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery';

type VisualizationState = {
  data: Record<string, any>[];
  keys: string[];
  measurements: string[];
  loadedBreakdown: string;
  includeThumbnail: boolean;
  visualizedItems?: string[];
  visualization: AdBreakdownStatsVisualization;
};

const getState = (
  model: AdBreakdownModel,
  type: ChartType,
  queryResult: AdBreakdownResult['result'] = [],
  getKeys?: (state: VisualizationState) => string[]
) => {
  const state = {} as VisualizationState;
  const visualizedItems = model.modelData.config.selectedRows || [];

  state.includeThumbnail = model.includeThumbnail();
  state.loadedBreakdown = model.modelData.config.breakdown;
  state.visualizedItems = model.modelData.config.selectedRows;
  state.measurements = model.modelData.vizMeasurements[type] || [];
  state.visualization = model.modelData.visualizations[type];

  state.data = prepareDataForVisualization(
    queryResult
      .map((fetched) => {
        const selected = visualizedItems.find(
          (visualizedItem) => visualizedItem === fetched[state.loadedBreakdown]
        );

        return selected ? { breakDown: selected, ...fetched } : null;
      })
      .filter(Boolean)
      .sort((a, b) => {
        return visualizedItems.findIndex((visualizedItem) => visualizedItem === a.breakDown) >=
          visualizedItems.findIndex((visualizedItem) => visualizedItem === b.breakDown)
          ? 1
          : -1;
      })
  );

  state.keys = getKeys?.(state) || state.measurements || [];

  return state;
};

export const useVisualizationQueryResult = (props: {
  model: AdBreakdownModel;
  type?: ChartType;
  isModelUpdating?: boolean;
  getKeys?: (state: VisualizationState) => string[];
}): VisualizationState & {
  isLoading: boolean;
  result?: AdBreakdownResult;
} => {
  const {
    model,
    type = model.modelData.config.selectedVisualization,
    isModelUpdating,
    getKeys
  } = props;

  const { data: result, isLoading: isDataLoading } = useAdBreakdownResultQuery(model, type, {
    enabled: Boolean(model.modelData.config.selectedRows),
    keepPreviousData: true
  });
  const queryResult = result?.result;

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [state, setState] = useState<VisualizationState>(
    getState(model, type, queryResult, getKeys)
  );

  useEffect(() => {
    setIsLoading(true);

    if (queryResult && !isModelUpdating && !isDataLoading) {
      const state = getState(model, type, queryResult, getKeys);

      setState(state);
      setIsLoading(false);
    }
  }, [queryResult, isModelUpdating, isDataLoading]);

  return {
    ...state,
    isLoading: isLoading || isDataLoading,
    result
  };
};
