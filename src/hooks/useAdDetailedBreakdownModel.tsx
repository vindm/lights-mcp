import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
import { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { InitModelContext, initModelSpecs } from './AdBreakdownModel/initModelSpecs';
import { useModel } from './AdBreakdownModel/useModel';
import { useModelValue } from './AdBreakdownModel/useModelValue';

export function useAdDetailedBreakdownModel(
  id: string,
  modelData?: AdBreakdownSpecs | null
): AdBreakdownModel {
  const allAdsAccounts = useModelAdsAccounts(id);
  const [modelValue, setModelValue] = useModelValue({
    modelData,
    allAdsAccounts,
    initSpecs: initModelSpecs as (
      specs: Partial<AdBreakdownSpecs> | undefined,
      context: InitModelContext
    ) => AdBreakdownSpecs
  });

  return useModel({
    id,
    value: modelValue,
    setValue: setModelValue
  });
}
