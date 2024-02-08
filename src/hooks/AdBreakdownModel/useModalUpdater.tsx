import { Dispatch, SetStateAction, useEffect, useMemo } from 'react';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { getSpecsHash } from './utils';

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

    // Object.keys(modelValue).forEach((key) => {
    //   console.log(key, objectHash(modelValue[key]), objectHash(modelData[key]));
    // });

    updateFunction(modelValue);
  }, [modelValue, updateFunction]);
};
