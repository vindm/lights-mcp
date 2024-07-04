import { Dispatch, SetStateAction, useEffect, useMemo } from 'react';
import {
  getCustomDimensionFields,
  getDimensionFields
} from '#/src/components/filters/AdBreakdownFilter/useAdBreakdownFilters';
import { useModelHashes } from '#/src/hooks/AdBreakdownModel/useModelHashes';
import { useModelFields } from '#/src/hooks/useModelFields';
import {
  AdBreakdownModel,
  AdBreakdownModelSetters,
  AdBreakdownSpecs
} from '#/src/types/AdBreakdownModel';
import type { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';
import { createModel } from './createModel';
import { shouldIncludeThumbnail } from './utils/index';

export const useModel = (props: {
  id: ContentItem['id'] | ContentItemPublicKey;
  value: AdBreakdownSpecs;
  setValue: Dispatch<SetStateAction<AdBreakdownSpecs>>;
}): AdBreakdownModel => {
  const { id, value, setValue } = props;

  const { modelFields, modelFieldsMap } = useModelFields(value.config?.adsAccountId);

  const model = useMemo<AdBreakdownModelSetters>(() => {
    return createModel(setValue, modelFieldsMap);
  }, [setValue, modelFieldsMap]);

  const hashes = useModelHashes(value);

  const includeThumbnail = Boolean(
    value.config.breakdown && shouldIncludeThumbnail(value.config.breakdown, modelFieldsMap)
  );

  useEffect(() => {
    if (!modelFields) {
      return;
    }

    const dimensionFields = getDimensionFields(modelFields, true);

    if (
      !dimensionFields.some((field) => field.propertyName === value.config.breakdown) &&
      !getCustomDimensionFields(modelFields).some(
        (field) => field.propertyName === value.config.breakdown
      )
    ) {
      model.setBreakdown(
        dimensionFields.filter((field) => field.visible)[0]?.propertyName ||
          dimensionFields[0].propertyName
      );
    }
  }, [modelFields]);

  return useMemo<AdBreakdownModel>(() => {
    return {
      id,
      ...model,
      ...hashes,
      modelData: value,
      includeThumbnail
    };
  }, [id, model, value]);
};
