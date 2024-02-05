import { useEffect, useMemo, useState } from 'react';
import prepareDataForVisualization from '#/src/utils/prepareDataForVisualization';
import { ChartType } from '#/src/types/ChartType';
import type { Breakdown } from '#/src/types/Breakdown';
import {
  AdBreakdownModel,
  AdBreakdownSpecsColumn,
  AdBreakdownSpecsVisualization,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery';
import debounce from 'lodash/debounce';
import { MenuKey } from '#/packages/ui';

type VisualizationState = {
  data: Record<string, any>[];
  keys: string[];
  measurements: string[];
  loadedBreakdown: Breakdown;
  includeThumbnail: boolean;
  selectedRows?: string[];
  visualization: AdBreakdownSpecsVisualization;
  selectedColumns?: AdBreakdownSpecsColumn['propertyName'][];
  xAxisColumns?: AdBreakdownSpecsColumn['propertyName'][];
  yAxisColumns?: AdBreakdownSpecsColumn['propertyName'][];
  seriesAxisColumns?: AdBreakdownSpecsColumn['propertyName'][];
};

const getState = (
  model: AdBreakdownModel,
  type: ChartType,
  queryResult: AdBreakdownResult['result'] = [],
  getKeys?: (state: VisualizationState) => string[]
) => {
  const state = {} as VisualizationState;
  const visualizedItems = model.modelData.config.selectedRows || [];

  state.selectedRows = visualizedItems;
  state.loadedBreakdown = model.modelData.config.breakdown;
  state.includeThumbnail = model.includeThumbnail();
  state.visualization = model.modelData.visualizations[type];
  state.xAxisColumns = model.getAxisColumns(AxisAssignment.X).map((column) => column.propertyName);
  state.yAxisColumns = model.getAxisColumns(AxisAssignment.Y).map((column) => column.propertyName);
  state.seriesAxisColumns = model
    .getAxisColumns(AxisAssignment.SERIES)
    .filter((column) => !['countAdId', 'thumbnailUrl'].includes(column.propertyName))
    .map((column) => column.propertyName);

  state.data = prepareDataForVisualization(
    queryResult
      .map((fetched) => {
        const selected = visualizedItems.find(
          (visualizedItem) => visualizedItem === fetched[state.loadedBreakdown]
        );

        return typeof selected === 'string'
          ? {
              breakDown: selected || 'None',
              [state.loadedBreakdown]: selected || 'None',
              ...fetched
            }
          : null;
      })
      .filter(Boolean)
  );

  state.keys = getKeys?.(state) || state.measurements || [];

  return state;
};

export const useVisualizationQueryResult = (props: {
  model: AdBreakdownModel;
  type?: ChartType;
  disabled?: boolean;
  getKeys?: (state: VisualizationState) => string[];
}): VisualizationState & {
  isLoading: boolean;
  result?: AdBreakdownResult;
  setSelectedColumns: (v: MenuKey[]) => void;
} => {
  const { model, type = model.modelData.config.selectedVisualization, disabled, getKeys } = props;

  const { data: result, isLoading: isDataLoading } = useAdBreakdownResultQuery(model, type, {
    enabled: Boolean(model.modelData.config.selectedRows),
    public: disabled
  });

  const queryResult = result?.result;

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [state, setState] = useState<VisualizationState>(
    getState(model, type, queryResult, getKeys)
  );

  const updateAxisColumns = useMemo(
    () => debounce((v) => model.setAxisColumns(v as string[], AxisAssignment.Y), 300),
    [model.setAxisColumns]
  );

  const [selectedColumns, _setSelectedColumns] = useState(state.yAxisColumns);

  const setSelectedColumns = (v: MenuKey[]) => {
    _setSelectedColumns(v as string[]);
    updateAxisColumns(v as string[]);
  };

  useEffect(() => {
    _setSelectedColumns(state.yAxisColumns);
  }, [state.yAxisColumns]);

  useEffect(() => {
    setIsLoading(true);

    if (queryResult) {
      const state = getState(model, type, queryResult, getKeys);

      setState(state);
      setIsLoading(false);
    }
  }, [queryResult]);

  return {
    ...state,
    isLoading: isLoading || isDataLoading,
    result,
    selectedColumns,
    setSelectedColumns
  };
};
