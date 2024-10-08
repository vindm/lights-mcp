import { useModelAdsAccount } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
import { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import {
  InitModelContext,
  initModelSpecs as baseInitModelSpecs
} from './AdBreakdownModel/initModelSpecs';
import { useModel } from './AdBreakdownModel/useModel';
import { useModelValue } from './AdBreakdownModel/useModelValue';

const initModelSpecs = (
  specs?: Partial<AdBreakdownSpecs>,
  context?: InitModelContext
): AdBreakdownSpecs => {
  const initValue = specs || {};

  return {
    ...baseInitModelSpecs(
      {
        ...initValue,
        config: {
          ...(initValue.config || {}),
          selectedRows: undefined
        }
      },
      context
    )
  };
};

export function useAdDetailedBreakdownModel(id, modelData: any): AdBreakdownModel {
  const adsAccount = useModelAdsAccount(id, modelData);
  const [modelValue, setModelValue] = useModelValue({
    modelData,
    adsAccount,
    initSpecs: initModelSpecs
  });

  return useModel({
    id,
    adsAccount,
    value: modelValue,
    setValue: setModelValue
  });
}
