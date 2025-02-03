import { useFlagWithAnalytics } from '#/packages/analytics';
import type { ContentItem, ContentItemPublicKey } from '#/packages/content-item/types/ContentItem';
import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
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
  const allAdsAccounts = useModelAdsAccounts(id);

  const [modelValue, setModelValue] = useModelValue({
    modelData,
    allAdsAccounts,
    initSpecs: initSpecs || initModelSpecs
  });

  useModalUpdater(modelData, modelValue, setModelValue, updateFunction);

  return useModel({
    id,
    value: modelValue,
    setValue: setModelValue
  });
}
