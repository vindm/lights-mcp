import { useMetricsPresets } from '../components/MetricsPresetsContext';

export const useEditPreset = () => {
  const {
    state: { selectedPreset },
    dispatch
  } = useMetricsPresets();

  const updateMetrics = (metrics: string[]) => {
    dispatch({
      type: 'UPDATE_PRESET',
      payload: {
        id: selectedPreset?.id || '',
        name: selectedPreset?.name || '',
        metrics
      }
    });
  };

  const renamePreset = (name: string) => {
    dispatch({
      type: 'UPDATE_PRESET',
      payload: {
        id: selectedPreset?.id || '',
        metrics: selectedPreset?.metrics || [],
        name
      }
    });
  };

  return { updateMetrics, renamePreset };
};
