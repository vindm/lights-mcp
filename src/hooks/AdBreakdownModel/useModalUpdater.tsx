import {
  Dispatch,
  SetStateAction,
  useDeferredValue,
  useEffect,
  useMemo,
  useTransition
} from 'react';
// import { compareModelsValue } from '#/src/hooks/AdBreakdownModel/compareModelsValue';
import { getSpecsHash } from '#/src/hooks/AdBreakdownModel/utils';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const useModalUpdater = (
  modelData: Partial<AdBreakdownSpecs> | undefined,
  modelValue: AdBreakdownSpecs,
  setModelValue: Dispatch<SetStateAction<AdBreakdownSpecs>>,
  updateFunction?: (model: AdBreakdownSpecs) => void
) => {
  const [transitioning, startTransition] = useTransition();
  // const defModelValue = useDeferredValue(modelValue);

  const lastHash = useMemo(() => {
    return modelData && getSpecsHash(modelData);
  }, [modelData]);

  useEffect(() => {
    if (!updateFunction || !modelData || !modelValue || lastHash === getSpecsHash(modelValue)) {
      return;
    }

    // compareModelsValue(modelData, modelValue);

    // startTransition(() =>
    updateFunction({
      config: modelValue.config,
      columns: modelValue.columns,
      visualizations: { common: modelValue.visualization }
    });
    // );
  }, [modelValue]);
};
