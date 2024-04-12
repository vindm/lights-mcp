import { Dispatch, SetStateAction, useEffect, useMemo } from 'react';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { getSpecsHash } from './utils';

export const useModalUpdater = (
  modelData: Partial<AdBreakdownSpecs> | undefined,
  modelValue: AdBreakdownSpecs,
  setModelValue: Dispatch<SetStateAction<AdBreakdownSpecs>>,
  updateFunction?: (model: AdBreakdownSpecs) => void
) => {
  const lastHash = useMemo(() => {
    return modelData && getSpecsHash({ ...modelData, pagination: modelValue?.pagination });
  }, [modelData, modelValue?.pagination]);

  useEffect(() => {
    if (!updateFunction || !modelValue || !modelData || lastHash === getSpecsHash(modelValue)) {
      return;
    }

    // compareModelsValue(modelValue, modelData);

    updateFunction({
      config: modelValue.config,
      columns: modelValue.columns,
      visualizations: modelValue.visualizations
    } as AdBreakdownSpecs);
  }, [modelValue]);
};
