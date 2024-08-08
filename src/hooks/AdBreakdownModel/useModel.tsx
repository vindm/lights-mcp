import { useQueryClient } from '@tanstack/react-query';
import { Dispatch, SetStateAction, useEffect, useMemo } from 'react';
import {
  getCustomDimensionFields,
  getDimensionFields
} from '#/src/components/filters/AdBreakdownFilter/useAdBreakdownFilters';
import { useModelHashes } from '#/src/hooks/AdBreakdownModel/useModelHashes';
import { useModelFields } from '#/src/hooks/useModelFields';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import { getContentItemByPublicKeyQueryKey } from '#/src/queries/useContentItemByPublicKeyQuery';
import {
  AdBreakdownModel,
  AdBreakdownModelSetters,
  AdBreakdownSpecs
} from '#/src/types/AdBreakdownModel';
import type { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';
import { ContentItemByPublicKey } from '#/src/types/ContentItem';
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

  const queryClient = useQueryClient();
  const publicReport = queryClient.getQueryData<ContentItemByPublicKey>(
    getContentItemByPublicKeyQueryKey(id)
  );

  const workspaceAdsAccount = useWorkspaceAdsAccount(value.config.adsAccountId);
  const adsAccount = publicReport?.adAccount || workspaceAdsAccount;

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
