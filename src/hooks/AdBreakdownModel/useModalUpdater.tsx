import { Dispatch, SetStateAction, useDeferredValue, useEffect, useMemo } from 'react';
import { getSpecsHash } from '#/src/hooks/AdBreakdownModel/utils';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const useModalUpdater = (
  modelData: Partial<AdBreakdownSpecs> | undefined,
  modelValue: AdBreakdownSpecs,
  setModelValue: Dispatch<SetStateAction<AdBreakdownSpecs>>,
  updateFunction?: (model: AdBreakdownSpecs) => void
) => {
  const defModelValue = useDeferredValue(modelValue);

  const lastHash = useMemo(() => {
    return modelData && getSpecsHash(modelData);
  }, [modelData]);

  useEffect(() => {
    if (!updateFunction || !modelData || !modelValue || lastHash === getSpecsHash(defModelValue)) {
      return;
    }

    // compareModelsValue(modelData, modelValue);

    updateFunction({
      config: defModelValue.config,
      columns: defModelValue.columns,
      visualizations: { common: defModelValue.visualization }
    } as AdBreakdownSpecs);
  }, [defModelValue]);
};
