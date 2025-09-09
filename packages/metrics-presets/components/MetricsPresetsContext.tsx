import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer
} from 'react';
import { CategoryPreset, MetricPreset, MetricPresetType } from '#/packages/metrics-presets/types';
import { MetricCard, getMetricCardDataFromField } from '#/src/components/metrics/MetricCard';
import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { NEW_PRESET_ID } from '../const';
import { useGetMetricPresets } from '../hooks/useGetMetricPresets';
import { useHashModal } from '../hooks/useHashModal';
import { useAddMetricPresetQuery } from '../queries/useAddMetricPresetQuery';
import { useDeleteMetricPresetQuery } from '../queries/useDeleteMetricPresetQuery';
import {
  useUpdateMetricPresetQuery,
  useUpdateMetricPresetVisibilityQuery
} from '../queries/useUpdateMetricPresetQuery';

interface MetricsPresetsState {
  selectedPreset: MetricPreset | null;
  selectedPresetId: string | null;
  categories: CategoryPreset[];
  presets: MetricPreset[];
  isModalOpen: boolean;
  workspaceId: string | null;
  isLoadingPresets: boolean;
  adsAccountIds: string[];
  applyButtonState: {
    label: string;
    onClick: () => void;
    isDisabled?: boolean;
    tip?: string;
  } | null;
  isCreatingNewPreset: boolean;
}

type MetricsPresetsAction =
  | { type: 'SET_SELECTED_PRESET'; payload: MetricPreset | null }
  | { type: 'SET_SELECTED_PRESET_ID'; payload: string | null }
  | { type: 'SET_ADS_ACCOUNT_IDS'; payload: string[] }
  | { type: 'SET_CATEGORIES'; payload: { categories: CategoryPreset[]; presets: MetricPreset[] } }
  | { type: 'SET_MODAL_OPEN'; payload: boolean }
  | { type: 'CREATE_PRESET'; payload?: { metrics: string[] } }
  | { type: 'UPDATE_PRESET'; payload: { id: string; name: string; metrics: string[] } }
  | { type: 'DELETE_PRESET'; payload: string };

const initialState = ({
  metricPreset,
  adsAccountIds
}: {
  metricPreset: MetricPreset['id'] | null;
  adsAccountIds: string[];
}): MetricsPresetsState => ({
  selectedPreset: null,
  selectedPresetId: metricPreset ?? null,
  categories: [],
  presets: [],
  isModalOpen: false,
  workspaceId: null,
  isLoadingPresets: true,
  applyButtonState: null,
  isCreatingNewPreset: false,
  adsAccountIds
});

const MetricsPresetsContext = createContext<{
  state: MetricsPresetsState;
  dispatch: React.Dispatch<MetricsPresetsAction>;
  metricOptions: MetricsDropdownOption[];
  deletePreset: (presetId: string) => void;
  isDeleting: boolean;
  updatePresetVisibility: (presetId: string, visible: boolean) => void;
  isUpdating: boolean;
  modal: {
    isOpen: boolean;
    open: () => void;
    close: () => void;
  };
} | null>(null);

const metricsPresetsReducer = (
  state: MetricsPresetsState,
  action: MetricsPresetsAction
): MetricsPresetsState => {
  switch (action.type) {
    case 'SET_SELECTED_PRESET_ID':
      return {
        ...state,
        categories: state.categories.map((category) => ({
          ...category,
          presets: category.presets
            .map((preset) => {
              if (preset.id.startsWith(NEW_PRESET_ID)) {
                return null;
              }
              return preset;
            })
            .filter(Boolean) as MetricPreset[]
        })),
        selectedPresetId: action.payload
      };
    case 'SET_ADS_ACCOUNT_IDS':
      return { ...state, adsAccountIds: action.payload };
    case 'SET_CATEGORIES':
      return { ...state, categories: action.payload.categories, presets: action.payload.presets };
    case 'SET_MODAL_OPEN':
      return { ...state, isModalOpen: action.payload };
    case 'CREATE_PRESET': {
      const newPreset: MetricPreset = {
        id: NEW_PRESET_ID + '-' + Date.now().toString(),
        name: '',
        metrics: action?.payload?.metrics ?? [],
        visible: true,
        category: MetricPresetType.USER,
        workspaceId: state.workspaceId ?? '',
        adsAccountId: state.adsAccountIds[0] ?? ''
      };

      if (!state.categories.find((category) => category.categoryType === MetricPresetType.USER)) {
        state.categories.push({
          categoryType: MetricPresetType.USER,
          categoryName: 'Ad account presets',
          presets: []
        });
      }

      return {
        ...state,
        categories: state.categories.map((category) => {
          if (category.categoryType === MetricPresetType.USER) {
            return {
              ...category,
              presets: [...category.presets, newPreset]
            };
          }
          return category;
        }),
        selectedPresetId: newPreset.id
      };
    }
    case 'UPDATE_PRESET':
      return {
        ...state,
        categories: state.categories.map((category) => ({
          ...category,
          presets: category.presets.map((preset) =>
            preset.id === action.payload.id
              ? { ...preset, name: action.payload.name, metrics: action.payload.metrics }
              : preset
          )
        }))
      };
    case 'DELETE_PRESET':
      return {
        ...state,
        categories: state.categories.map((category) => ({
          ...category,
          presets: category.presets.filter((preset) => preset.id !== action.payload)
        })),
        selectedPresetId: state.selectedPresetId === action.payload ? null : state.selectedPresetId
      };
    default:
      return state;
  }
};

export const MetricsPresetsProvider = ({
  children,
  options,
  metricPreset,
  setMetricPreset,
  loading,
  adsAccountIds
}: {
  children: ReactNode;
  options: MetricsDropdownOption[];
  metricPreset: MetricPreset['id'] | null;
  setMetricPreset: (preset: MetricPreset) => void;
  loading: boolean;
  adsAccountIds: string[];
}) => {
  const {
    isOpen: metricPresetsModalOpen,
    open: openMetricPresetsModal,
    close: closeMetricPresetsModal
  } = useHashModal('metrics-presets');

  const [state, dispatch] = useReducer(
    metricsPresetsReducer,
    initialState({ metricPreset, adsAccountIds })
  );

  useEffect(() => {
    dispatch({ type: 'SET_ADS_ACCOUNT_IDS', payload: adsAccountIds });
  }, [adsAccountIds]);

  const addMetricPreset = useAddMetricPresetQuery({
    onSuccess: (data) => {
      dispatch({ type: 'SET_SELECTED_PRESET_ID', payload: data.id });
      setMetricPreset(data);
    }
  });
  const updateMetricPreset = useUpdateMetricPresetQuery({
    adsAccountId: adsAccountIds[0],
    onSuccess: (data) => {
      setMetricPreset(data);
      closeModal();
    }
  });
  // const updateMetricPresetName = useUpdateMetricPresetNameQuery({
  //   platform: Platform.META,
  //   onSuccess: (data) => {
  //     setMetricPreset(data);
  //     closeMetricPresetsModal();
  //   }
  // });
  const closeModal = useCallback(() => {
    // dispatch({ type: 'SET_SELECTED_PRESET_ID', payload: null });
    closeMetricPresetsModal();
  }, [closeMetricPresetsModal]);

  const {
    presets: initialPresets,
    categories: initialCategories,
    isLoading: isLoadingPresets
  } = useGetMetricPresets(adsAccountIds[0]);

  useEffect(() => {
    if (initialCategories?.length > 0) {
      dispatch({
        type: 'SET_CATEGORIES',
        payload: { categories: initialCategories, presets: initialPresets }
      });
    }
  }, [initialPresets]);

  useEffect(() => {
    if (metricPreset) {
      dispatch({ type: 'SET_SELECTED_PRESET_ID', payload: metricPreset });
    }
  }, [metricPreset]);

  const selectedPreset = useMemo(() => {
    return (
      state.categories
        .flatMap((category) => category.presets)
        .find((preset) => preset.id === state.selectedPresetId) ?? null
    );
  }, [state.selectedPresetId, state.categories]);

  const { mutateAsync: deleteMetricPreset, isPending: isDeleting } = useDeleteMetricPresetQuery({
    adsAccountId: selectedPreset?.adsAccountId ?? ''
  });

  const deletePreset = useCallback(
    (presetId: string) => {
      if (presetId) {
        deleteMetricPreset(presetId);
        dispatch({ type: 'DELETE_PRESET', payload: presetId });
      }
    },
    [deleteMetricPreset, dispatch]
  );

  const { mutateAsync: updateMetricPresetVisibility, isPending: isUpdating } =
    useUpdateMetricPresetVisibilityQuery({
      adsAccountId: selectedPreset?.adsAccountId ?? ''
    });

  const updatePresetVisibility = useCallback(
    (presetId: string, visible: boolean) => {
      if (selectedPreset?.id === presetId && visible) {
        dispatch({ type: 'SET_SELECTED_PRESET_ID', payload: null });
      }

      updateMetricPresetVisibility({ presetId, visible });
    },
    [updateMetricPresetVisibility, selectedPreset]
  );

  const metricOptions = useMemo<MetricsDropdownOption[]>(
    () =>
      options.map(({ description, ...option }) => {
        const metricData =
          description &&
          getMetricCardDataFromField({
            name: option.label,
            description: description
          });

        return {
          ...option,
          id: option.value,
          tooltip: metricData ? <MetricCard {...metricData} /> : null
        };
      }),
    [options]
  );

  const createNewPreset = useCallback(() => {
    addMetricPreset.mutate({
      metrics: selectedPreset?.metrics ?? [],
      name: selectedPreset?.name ?? '',
      visible: true,
      category: MetricPresetType.USER,
      adsAccountId: selectedPreset?.adsAccountId ?? ''
    });
    closeModal();
  }, [addMetricPreset, closeModal, selectedPreset]);

  const isCreatingNewPreset = useMemo(() => {
    return Boolean(state.selectedPresetId?.startsWith(NEW_PRESET_ID));
  }, [state.selectedPresetId]);

  const isEditingCurrentPreset = useMemo(() => {
    const initialPreset = initialPresets.find((preset) => preset.id === selectedPreset?.id);

    return (
      selectedPreset &&
      (initialPreset?.metrics !== selectedPreset.metrics ||
        initialPreset?.name !== selectedPreset.name)
    );
  }, [selectedPreset, initialPresets]);

  const applyButtonState = useMemo(() => {
    if (isCreatingNewPreset) {
      return {
        label: 'Create and apply preset',
        onClick: createNewPreset,
        isDisabled: selectedPreset?.metrics.length === 0,
        tip: selectedPreset?.metrics.length === 0 ? 'Select at least one metric' : undefined
      };
    }

    if (isEditingCurrentPreset) {
      return {
        label: 'Save and apply preset',
        onClick: () => {
          updateMetricPreset.mutate({
            presetId: selectedPreset?.id ?? '',
            metrics: selectedPreset?.metrics ?? [],
            name: selectedPreset?.name ?? ''
          });
        },
        isDisabled: selectedPreset?.metrics.length === 0,
        tip: selectedPreset?.metrics.length === 0 ? 'Select at least one metric' : undefined
      };
    }

    return {
      label: 'Apply preset',
      onClick: () => {
        if (selectedPreset) {
          setMetricPreset(selectedPreset);
          closeModal();
        }
      },
      isDisabled:
        selectedPreset?.metrics.length === 0 ||
        !selectedPreset?.visible ||
        selectedPreset?.id === metricPreset,
      tip: !selectedPreset?.visible
        ? 'Preset is not visible'
        : selectedPreset?.id === metricPreset
          ? 'Preset is already applied'
          : undefined
    };
  }, [
    closeModal,
    createNewPreset,
    isCreatingNewPreset,
    isEditingCurrentPreset,
    metricPreset,
    selectedPreset,
    setMetricPreset,
    updateMetricPreset
  ]);

  return (
    <MetricsPresetsContext.Provider
      value={{
        state: {
          ...state,
          adsAccountIds,
          selectedPreset,
          isLoadingPresets: loading || isLoadingPresets,
          applyButtonState,
          isCreatingNewPreset
        },
        dispatch,
        deletePreset,
        isDeleting,
        updatePresetVisibility,
        isUpdating,
        metricOptions,
        modal: {
          isOpen: metricPresetsModalOpen,
          open: openMetricPresetsModal,
          close: closeModal
        }
      }}
    >
      {children}
    </MetricsPresetsContext.Provider>
  );
};

export const useMetricsPresets = () => {
  const context = useContext(MetricsPresetsContext);
  if (!context) {
    throw new Error('useMetricsPresets must be used within a MetricsPresetsProvider');
  }
  return context;
};
