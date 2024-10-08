import type { ContentItem, ContentItemPublicKey } from '#/packages/content-items/types/ContentItem';
import { useModelAdsAccount } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
import type { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { initModelSpecs } from './initModelSpecs';
import { useModalUpdater } from './useModalUpdater';
import { useModel } from './useModel';
import { useModelValue } from './useModelValue';

export function useAdBreakdownModel(
  id: ContentItem['id'] | ContentItemPublicKey,
  modelData: Partial<AdBreakdownSpecs> | undefined,
  updateFunction?: (model: AdBreakdownSpecs) => void,
  initSpecs?: any
): AdBreakdownModel {
  const adsAccount = useModelAdsAccount(id, modelData);
  const [modelValue, setModelValue] = useModelValue({
    modelData,
    adsAccount,
    initSpecs: initSpecs || initModelSpecs
  });

  useModalUpdater(modelData, modelValue, setModelValue, updateFunction);

  return useModel({
    id,
    adsAccount,
    value: modelValue,
    setValue: setModelValue
  });
}
