import { useCallback, useTransition } from 'react';
import { useChartSettingsModel } from '#/packages/model/hooks/AdBreakdownModel/useChartSettingsModel';

export const useSettingsModel = (props) => {
  const { state, setState, type, model, modelFieldsMap } = props;

  const [_, startTransition] = useTransition();

  const setVisualizationConfig = useCallback(
    (config) => {
      setState((prev) => ({
        ...prev,
        visualization: {
          ...prev.visualization,
          columns: prev.visualization?.columns || [],
          config:
            typeof config === 'function'
              ? (config as unknown as any)(prev.visualization?.config || {})
              : config
        }
      }));
      startTransition(() => model.setVisualizationConfig(config));
    },
    [model.setVisualizationConfig]
  );

  const settingsModel = useChartSettingsModel({
    selectedVisualization: type,
    visualization: state.visualization,
    setVisualizationConfig,
    modelFieldsMap
  });

  return settingsModel;
};
