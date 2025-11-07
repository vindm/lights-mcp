import type { ContentItem, ContentItemPublicKey } from '#/packages/content-item/types/ContentItem';
import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { useModelAdsAccounts } from '#/packages/model/hooks/AdBreakdownModel/useModelAdsAccount';
import type { AdBreakdownModel, AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { initModelSpecs } from './initModelSpecs';
import { useModel } from './useModel';
import { useModelUpdater } from './useModelUpdater';
import { useModelValue } from './useModelValue';

export function useAdBreakdownModel(
  id: ContentItem['id'] | ContentItemPublicKey,
  modelData: Partial<AdBreakdownSpecs> | undefined,
  updateFunction?: (model: AdBreakdownSpecs) => void,
  initSpecs?: any,
  latestSelectedAdsAccountId?: string,
  reportType?: ContentItemType,
  isDraft?: boolean
): AdBreakdownModel {
  const allAdsAccounts = useModelAdsAccounts(id);

  const [modelValue, setModelValue, resetModelValue] = useModelValue({
    modelData,
    allAdsAccounts,
    initSpecs: initSpecs || initModelSpecs,
    latestSelectedAdsAccountId,
    reportType,
    isDraft
  });

  useModelUpdater(modelData, modelValue, setModelValue, updateFunction);

  return useModel({
    id,
    value: modelValue,
    setValue: setModelValue,
    resetModelValue,
    reportType
  });
}
