import { Dispatch, SetStateAction, useEffect, useMemo } from 'react';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { getSpecsHash } from '#/src/hooks/AdBreakdownModel/utils';

export const useModalUpdater = (
  modelData: Partial<AdBreakdownSpecs> | undefined,
  modelValue: AdBreakdownSpecs,
  setModelValue: Dispatch<SetStateAction<AdBreakdownSpecs>>,
  updateFunction?: (model: AdBreakdownSpecs) => void
) => {
  const lastHash = useMemo(() => modelData && getSpecsHash(modelData), [modelData]);

  useEffect(() => {
    if (!updateFunction || !modelValue || !modelData || lastHash === getSpecsHash(modelValue)) {
      return;
    }

    updateFunction(modelValue);
  }, [modelValue, updateFunction]);
};
