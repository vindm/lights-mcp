import { Dispatch, SetStateAction, useEffect, useMemo, useState } from 'react';
import type { ContentItem, ContentItemPublicKey } from '#/packages/content-item/types/ContentItem';
import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { useModelAdsAccounts } from '#/packages/model/hooks/AdBreakdownModel/useModelAdsAccount';
import { useModelHashes } from '#/packages/model/hooks/AdBreakdownModel/useModelHashes';
import {
  AdBreakdownModel,
  AdBreakdownModelSetters,
  AdBreakdownSpecs
} from '#/packages/model/types/AdBreakdownModel';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import {
  getCustomDimensionFields,
  getDimensionFields,
  isAIDimension
} from '#/packages/model-field/utils';
import { createModel } from './createModel';
import { useUndo } from './useUndo';
import { shouldIncludeThumbnail } from './utils';

export const useModel = (props: {
  id: ContentItem['id'] | ContentItemPublicKey;
  value: AdBreakdownSpecs;
  setValue: Dispatch<SetStateAction<AdBreakdownSpecs>>;
  resetModelValue: (initialModelData: Partial<AdBreakdownSpecs> | undefined | null) => void;
  reportType?: ContentItemType;
}): AdBreakdownModel => {
  const { id, value, setValue, resetModelValue, reportType } = props;
  const { undo, undoAvailable } = useUndo({ value, setValue });
  const allAdsAccounts = useModelAdsAccounts(id);
  const adsAccounts = useModelAdsAccounts(id, value?.config?.adsAccountIds);

  const {
    modelFields,
    modelFieldsMap,
    isLoading: isModelFieldsLoading
  } = useModelFieldsByAdsAccountIds(value?.config?.adsAccountIds);

  const [isProcessingAdsAccountUpdate, setIsProcessingAdsAccountUpdate] =
    useState(isModelFieldsLoading);

  const model = useMemo<AdBreakdownModelSetters>(() => {
    return createModel(setValue, modelFieldsMap, {
      onAccountChange: ({ adsAccountIds }) => {
        setIsProcessingAdsAccountUpdate(true);
        const allAdsAccountsForCurrencies = allAdsAccounts?.filter((acc) =>
          adsAccountIds?.includes(acc.id)
        );
        const uniqueCurrencies = [
          ...new Set(allAdsAccountsForCurrencies?.map((account) => account.currency))
        ];
        const preselectedCurrency = uniqueCurrencies[0];
        const allCurrenciesEqual = uniqueCurrencies?.every(
          (currency) => currency === preselectedCurrency
        );

        if (
          adsAccountIds.length > 1 &&
          allCurrenciesEqual &&
          value.config.convertToCurrency !== preselectedCurrency
        ) {
          return {
            convertToCurrency: preselectedCurrency
          };
        }

        return {
          convertToCurrency: undefined
        };
      }
    });
  }, [setValue, modelFieldsMap, allAdsAccounts, value?.config?.convertToCurrency]);

  const hashes = useModelHashes(value);

  const includeThumbnail = shouldIncludeThumbnail(value?.config?.breakdowns, modelFieldsMap);

  // Updates breakdown if it's empty once ads account model fields are ready
  useEffect(() => {
    if (modelFields) {
      const dimensionFields = getDimensionFields(modelFields, {
        includeNotVisible: true,
        includeDynamic: true
      });

      if (
        !value?.config?.breakdowns?.length ||
        value?.config?.breakdowns?.some((breakdown) => {
          const isDimension = dimensionFields.some(
            (field) =>
              field.propertyName === breakdown &&
              (field.visible ||
                [Breakdown.AD_ID, Breakdown.CREATIVE_ID].includes(field.propertyName))
          );
          const isCustomDimension = getCustomDimensionFields(modelFields).some(
            (field) => field.propertyName === breakdown
          );
          const isCustomBreakdown = value.columns.some(
            (column) => column.propertyName === breakdown && column.customBreakdown
          );
          const isAIBreakdown = isAIDimension(modelFieldsMap?.get(breakdown));

          return !isDimension && !isCustomDimension && !isCustomBreakdown && !isAIBreakdown;
        })
      ) {
        const breakdown =
          dimensionFields.find((it) =>
            [Breakdown.AD_NAME, Breakdown.CREATIVE_NAME].includes(it.propertyName)
          )?.propertyName ??
          dimensionFields.filter((field) => field.visible)[0]?.propertyName ??
          dimensionFields[0]?.propertyName;

        model.setBreakdown([breakdown].filter(Boolean));
      }
    }

    setIsProcessingAdsAccountUpdate(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modelFields, isModelFieldsLoading]);

  return useMemo<AdBreakdownModel>(() => {
    return {
      id,
      ...model,
      ...hashes,
      reportType,
      adsAccounts,
      modelData: value,
      includeThumbnail,
      isProcessing: isProcessingAdsAccountUpdate,
      undo,
      undoAvailable,
      resetModelValue
    };
  }, [
    id,
    model,
    hashes,
    adsAccounts,
    value,
    includeThumbnail,
    isProcessingAdsAccountUpdate,
    undo,
    undoAvailable,
    resetModelValue,
    reportType
  ]);
};
