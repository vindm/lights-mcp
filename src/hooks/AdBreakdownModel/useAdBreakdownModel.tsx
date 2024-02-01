import { Dispatch, SetStateAction, useCallback, useEffect, useMemo } from 'react';
import type { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { getSpecsHash } from './utils';
import { initModelSpecs } from './initModelSpecs';
import { useModel } from './useModel';
import { useModelValue } from './useModelValue';
import debounce from 'lodash/debounce';

const useModalUpdater = (
  modelData: Partial<AdBreakdownSpecs> | undefined,
  modelValue: AdBreakdownSpecs,
  setModelValue: Dispatch<SetStateAction<AdBreakdownSpecs>>,
  updateFunction?: (model: AdBreakdownSpecs) => void
) => {
  const lastHash = useMemo(() => modelData && getSpecsHash(modelData), [modelData]);

  const update = useCallback(
    (modelValue: AdBreakdownSpecs) => {
      if (updateFunction && lastHash !== getSpecsHash(modelValue)) {
        updateFunction?.(modelValue);
      }
    },
    [updateFunction]
  );

  const debouncedUpdate = useMemo(() => debounce(update, 500), [update]);

  useEffect(() => {
    if (!updateFunction || !modelValue || !modelData || lastHash === getSpecsHash(modelValue)) {
      return;
    }

    debouncedUpdate(modelValue);
  }, [modelValue, debouncedUpdate]);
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

  useModalUpdater(modelData, modelValue, setModelValue, updateFunction);

  return useModel({
    id,
    value: modelValue,
    setValue: setModelValue
  });
}
