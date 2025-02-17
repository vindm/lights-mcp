import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
import { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { initModelSpecs } from './AdBreakdownModel/initModelSpecs';
import { useModel } from './AdBreakdownModel/useModel';
import { useModelValue } from './AdBreakdownModel/useModelValue';

export function useAdDetailedBreakdownModel(
  id: string,
  modelData: AdBreakdownSpecs
): AdBreakdownModel {
  const allAdsAccounts = useModelAdsAccounts(id);
  const [modelValue, setModelValue] = useModelValue({
    modelData,
    allAdsAccounts,
    initSpecs: initModelSpecs
  });

  return useModel({
    id,
    value: modelValue,
    setValue: setModelValue
  });
}
