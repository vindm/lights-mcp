import type { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';
import type { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { initModelSpecs } from './initModelSpecs';
import { useModel } from './useModel';
import { useModelValue } from './useModelValue';
import { useModalUpdater } from './useModalUpdater';

export function useAdBreakdownModel(
  id: ContentItem['id'] | ContentItemPublicKey,
  modelData: Partial<AdBreakdownSpecs> | undefined,
  updateFunction?: (model: AdBreakdownSpecs) => void,
  initSpecs = initModelSpecs
): AdBreakdownModel {
  const [modelValue, setModelValue] = useModelValue({
    modelData,
    initSpecs
  });

  useModalUpdater(modelData, modelValue, setModelValue, updateFunction);

  return useModel({
    id,
    value: modelValue,
    setValue: setModelValue
  });
}
