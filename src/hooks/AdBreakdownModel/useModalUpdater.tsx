import isEqual from 'lodash.isequal';
import { Dispatch, SetStateAction, useEffect } from 'react';
// import { compareModelsValue } from '#/src/hooks/AdBreakdownModel/compareModelsValue';
import { compareModelsValue } from '#/src/hooks/AdBreakdownModel/compareModelsValue';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const useModalUpdater = (
  modelData: Partial<AdBreakdownSpecs> | undefined,
  modelValue: AdBreakdownSpecs,
  setModelValue: Dispatch<SetStateAction<AdBreakdownSpecs>>,
  updateFunction?: (model: AdBreakdownSpecs) => void
) => {
  useEffect(() => {
    const isSame =
      !updateFunction ||
      !modelData ||
      !modelValue ||
      isEqual(
        {
          ...modelData,
          pagination: undefined,
          visualizations: undefined
        },
        {
          ...modelValue,
          pagination: undefined,
          visualizations: undefined
        }
      );

    if (isSame) {
      return;
    }

    // compareModelsValue(
    //   {
    //     ...modelData,
    //     pagination: undefined,
    //     visualizations: undefined
    //   },
    //   {
    //     ...modelValue,
    //     pagination: undefined,
    //     visualizations: undefined
    //   }
    // );

    updateFunction({
      config: modelValue.config,
      layout: modelValue.layout,
      columns: modelValue.columns,
      visualizations: { common: modelValue.visualization }
    });
  }, [modelValue]);
};
