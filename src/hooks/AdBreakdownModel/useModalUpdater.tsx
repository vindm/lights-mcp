import isEqual from 'lodash.isequal';
import { Dispatch, SetStateAction, useEffect } from 'react';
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
          config: {
            ...modelData.config,
            accountId: undefined,
            breakdown: undefined,
            selectedRows: undefined,
            comparePeriod: undefined
          },
          pagination: undefined,
          visualizations: undefined
        },
        {
          ...modelValue,
          config: {
            ...modelValue.config,
            accountId: undefined,
            breakdown: undefined,
            selectedRows: undefined,
            comparePeriod: undefined
          },
          pagination: undefined,
          visualizations: undefined
        }
      );

    if (isSame) {
      return;
    }

    compareModelsValue(
      {
        ...modelData,
        config: {
          ...modelData.config,
          accountId: undefined,
          breakdown: undefined,
          selectedRows: undefined,
          comparePeriod: undefined
        },
        pagination: undefined,
        visualizations: undefined
      },
      {
        ...modelValue,
        config: {
          ...modelValue.config,
          accountId: undefined,
          breakdown: undefined,
          selectedRows: undefined,
          comparePeriod: undefined
        },
        pagination: undefined,
        visualizations: undefined
      }
    );

    updateFunction({
      config: {
        ...modelValue.config,
        accountId: undefined,
        breakdown: undefined,
        selectedRows: undefined,
        comparePeriod: undefined
      },
      layout: modelValue.layout,
      columns: modelValue.columns,
      visualizations: { common: modelValue.visualization }
    });
  }, [modelValue]);
};
