import { useMemo } from 'react';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { createDetailedBreakdownModelSpecs } from '#/src/components/AdBreakdown/createDetailedBreakdownModelSpecs';
import { useAdDetailedBreakdownModel } from '#/src/hooks/useAdDetailedBreakdownModel';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const useTableSubrowsModel = (props) => {
  const { id, model } = props;
  const { modelData, adsAccounts } = model;
  const { modelFields, modelFieldsMap } = useModelFieldsByAdsAccounts(adsAccounts);

  const subModelInput = useMemo<AdBreakdownSpecs | null>(() => {
    return modelData
      ? createDetailedBreakdownModelSpecs({
          adsAccounts,
          modelData,
          modelFields,
          modelFieldsMap,
          extraColumns: modelData.columns.map((c) => c.propertyName)
        })
      : null;
  }, [modelData, adsAccounts, modelFields, modelFieldsMap]);

  const subModel = useAdDetailedBreakdownModel(id, subModelInput);

  return subModel;
};
