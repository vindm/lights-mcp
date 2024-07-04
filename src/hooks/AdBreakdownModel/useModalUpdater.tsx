import { Dispatch, SetStateAction, useEffect, useMemo } from 'react';
// import { compareModelsValue } from '#/src/hooks/AdBreakdownModel/compareModelsValue';
import { getSpecsHash } from '#/src/hooks/AdBreakdownModel/utils';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const useModalUpdater = (
  modelData: Partial<AdBreakdownSpecs> | undefined,
  modelValue: AdBreakdownSpecs,
  setModelValue: Dispatch<SetStateAction<AdBreakdownSpecs>>,
  updateFunction?: (model: AdBreakdownSpecs) => void
) => {
  const lastHash = useMemo(() => {
    return modelData && getSpecsHash(modelData);
  }, [modelData]);

  useEffect(() => {
    if (!updateFunction || !modelData || !modelValue || lastHash === getSpecsHash(modelValue)) {
      return;
    }

    // compareModelsValue(modelData, modelValue);

    updateFunction({
      config: modelValue.config,
      columns: modelValue.columns,
      visualizations: { common: modelValue.visualization }
    });
  }, [modelValue]);
};
