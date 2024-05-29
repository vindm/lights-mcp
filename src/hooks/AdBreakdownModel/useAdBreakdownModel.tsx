import type { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';
import { initModelSpecs } from './initModelSpecs';
import { useModalUpdater } from './useModalUpdater';
import { useModel, useModelFields } from './useModel';
import { useModelValue } from './useModelValue';

export function useAdBreakdownModel(
  id: ContentItem['id'] | ContentItemPublicKey,
  modelData: Partial<AdBreakdownSpecs> | undefined,
  updateFunction?: (model: AdBreakdownSpecs) => void,
  initSpecs = initModelSpecs
): AdBreakdownModel {
  const { modelFieldsMap } = useModelFields(modelData?.config?.adsAccountId);
  const [modelValue, setModelValue] = useModelValue({
    modelData,
    modelFieldsMap,
    initSpecs
  });

  useModalUpdater(modelData, modelValue, setModelValue, updateFunction);

  return useModel({
    id,
    value: modelValue,
    setValue: setModelValue
  });
}
