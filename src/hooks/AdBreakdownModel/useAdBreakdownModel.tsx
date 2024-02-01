import { useEffect, useMemo } from 'react';
import type { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { getSpecsHash } from './utils';
import { initModelSpecs } from './initModelSpecs';
import { useModel } from './useModel';
import { useModelValue } from './useModelValue';

const useModalUpdater = (
  modelData: Partial<AdBreakdownSpecs> | undefined,
  modelValue: AdBreakdownSpecs,
  updateFunction?: (model: AdBreakdownSpecs) => void
) => {
  const lastHash = useMemo(() => modelData && getSpecsHash(modelData), [modelData]);

  useEffect(() => {
    if (!updateFunction || !modelValue || !modelData || lastHash === getSpecsHash(modelValue)) {
      return;
    }

    updateFunction?.(modelValue);
  }, [modelValue, updateFunction]);
};

export function useAdBreakdownModel(
  id: string,
  modelData: Partial<AdBreakdownSpecs> | undefined,
  updateFunction?: (model: AdBreakdownSpecs) => void,
  initSpecs = initModelSpecs
): AdBreakdownModel {
  const [modelValue, setModelValue] = useModelValue({
    modelData,
    initSpecs
  });

  useModalUpdater(modelData, modelValue, updateFunction);

  return useModel({
    id,
    value: modelValue,
    setValue: setModelValue
  });
}
