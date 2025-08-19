import isEqual from 'lodash.isequal';
import { Dispatch, SetStateAction, useEffect } from 'react';
import type { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '../../types/TimeRangeType';

export const useModelUpdater = (
  modelData: Partial<AdBreakdownSpecs> | undefined,
  modelValue: AdBreakdownSpecs,
  setModelValue: Dispatch<SetStateAction<AdBreakdownSpecs>>,
  updateFunction?: (model: AdBreakdownSpecs) => void
) => {
  useEffect(() => {
    const bothModelsHaveCustomPeriod =
      modelData?.config?.timeRangeType === TIME_RANGE_TYPE.CUSTOM &&
      modelValue?.config?.timeRangeType === TIME_RANGE_TYPE.CUSTOM;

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
            comparePeriod: undefined,
            metricPresetMetrics: undefined,
            activeTab: undefined,
            ...(!bothModelsHaveCustomPeriod && { period: undefined })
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
            comparePeriod: undefined,
            metricPresetMetrics: undefined,
            activeTab: undefined,
            ...(!bothModelsHaveCustomPeriod && { period: undefined })
          },
          pagination: undefined,
          visualizations: undefined
        }
      );

    if (isSame) {
      return;
    }

    updateFunction({
      config: {
        ...modelValue.config,
        ...(modelValue?.config?.accountId && { accountId: undefined }),
        ...(modelValue?.config?.breakdown && { breakdown: undefined }),
        ...(modelValue?.config?.selectedRows && { selectedRows: undefined }),
        ...(modelValue?.config?.comparePeriod && { comparePeriod: undefined })
      },
      layout: modelValue.layout,
      columns: modelValue.columns,
      visualizations: { common: modelValue.visualization },
      segments: modelValue.segments
    });
  }, [modelValue]);
};
