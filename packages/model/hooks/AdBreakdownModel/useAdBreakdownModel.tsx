import type { ContentItem, ContentItemPublicKey } from '#/packages/content-item/types/ContentItem';
import { useModelAdsAccounts } from '#/packages/model/hooks/AdBreakdownModel/useModelAdsAccount';
import type { AdBreakdownModel, AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { initModelSpecs } from './initModelSpecs';
import { useModalUpdater } from './useModalUpdater';
import { useModel } from './useModel';
import { useModelValue } from './useModelValue';

export function useAdBreakdownModel(
  id: ContentItem['id'] | ContentItemPublicKey,
  modelData: Partial<AdBreakdownSpecs> | undefined,
  updateFunction?: (model: AdBreakdownSpecs) => void,
  initSpecs?: any,
  latestSelectedAdsAccountId?: string
): AdBreakdownModel {
  const allAdsAccounts = useModelAdsAccounts(id);

  const [modelValue, setModelValue, resetModelValue] = useModelValue({
    modelData,
    allAdsAccounts,
    initSpecs: initSpecs || initModelSpecs,
    latestSelectedAdsAccountId
  });

  useModalUpdater(modelData, modelValue, setModelValue, updateFunction);

  return useModel({
    id,
    value: modelValue,
    setValue: setModelValue,
    resetModelValue
  });
}
