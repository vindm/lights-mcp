import { Dispatch, SetStateAction, useEffect, useMemo } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import type { ContentItem, ContentItemPublicKey } from '#/packages/content-item/types/ContentItem';
import { useModelFields } from '#/packages/model-field/hooks/useModelFields';
import { getCustomDimensionFields, getDimensionFields } from '#/packages/model-field/utils';
import { useModelHashes } from '#/src/hooks/AdBreakdownModel/useModelHashes';
import {
  AdBreakdownModel,
  AdBreakdownModelSetters,
  AdBreakdownSpecs
} from '#/src/types/AdBreakdownModel';
import { createModel } from './createModel';
import { shouldIncludeThumbnail } from './utils';

export const useModel = (props: {
  id: ContentItem['id'] | ContentItemPublicKey;
  adsAccount: AdsAccount | undefined;
  value: AdBreakdownSpecs;
  setValue: Dispatch<SetStateAction<AdBreakdownSpecs>>;
}): AdBreakdownModel => {
  const { id, adsAccount, value, setValue } = props;

  const { modelFields, modelFieldsMap } = useModelFields(adsAccount?.id);

  const model = useMemo<AdBreakdownModelSetters>(() => {
    return createModel(setValue, modelFieldsMap);
  }, [setValue, modelFieldsMap]);

  const hashes = useModelHashes(value);

  const includeThumbnail = Boolean(
    value.config.breakdown && shouldIncludeThumbnail(value.config.breakdown, modelFieldsMap)
  );

  // Updates breakdown if it's empty once ads account model fields are ready
  useEffect(() => {
    if (!modelFields) {
      return;
    }

    const dimensionFields = getDimensionFields(modelFields, { includeNotVisible: true });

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
      adsAccount,
      modelData: value,
      includeThumbnail
    };
  }, [id, model, value, adsAccount]);
};
