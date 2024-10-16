import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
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

export function useAdDetailedBreakdownModel(
  id: string,
  modelData: AdBreakdownSpecs
): AdBreakdownModel {
  const adsAccounts = useModelAdsAccounts(id, modelData.config.adsAccountIds);
  const [modelValue, setModelValue] = useModelValue({
    modelData,
    adsAccounts,
    initSpecs: initModelSpecs
  });

  return useModel({
    id,
    adsAccounts,
    value: modelValue,
    setValue: setModelValue
  });
}
