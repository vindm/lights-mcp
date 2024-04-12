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
    return modelData && getSpecsHash(modelData);
  }, [modelData]);

  useEffect(() => {
    if (!updateFunction || !modelValue || !modelData || lastHash === getSpecsHash(modelValue)) {
      return;
    }

    // Object.keys(modelValue).forEach((key) => {
    //   if (objectHash(modelValue[key]) !== objectHash(modelData[key])) {
    //     console.log(
    //       'changed specs',
    //       key,
    //       key === 'visualizations'
    //         ? modelValue[key].BAR.columns
    //             .filter(
    //               (col, key2) =>
    //                 objectHash(modelValue[key].BAR.columns[key2]) !==
    //                 objectHash(modelData[key].BAR.columns[key2])
    //             )
    //             .map((col, key2) => [
    //               objectHash(modelValue[key].BAR.columns[key2]),
    //               objectHash(modelData[key].BAR.columns[key2]),
    //               modelValue[key].BAR.columns[key2],
    //               modelData[key].BAR.columns[key2]
    //             ])
    //         : Array.isArray(modelValue[key])
    //           ? modelValue[key]
    //               .filter(
    //                 (col, key2) =>
    //                   objectHash(modelValue[key][key2]) !== objectHash(modelData[key][key2])
    //               )
    //               .map((col, key2) => [modelValue[key][key2], modelData[key][key2]])
    //           : Array.from(
    //               new Set([...Object.keys(modelValue[key]), ...Object.keys(modelData[key])])
    //             )
    //               .filter(
    //                 (key2) => objectHash(modelValue[key][key2]) !== objectHash(modelData[key][key2])
    //               )
    //               .map((key2) => [modelValue[key][key2], modelData[key][key2]])
    //     );
    //   }
    // });

    updateFunction({
      config: modelValue.config,
      columns: modelValue.columns,
      visualizations: modelValue.visualizations
    } as AdBreakdownSpecs);
  }, [modelValue]);
};
