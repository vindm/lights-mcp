import { useMemo } from 'react';
import { useAdDetailedBreakdownModel } from '#/packages/model/hooks/useAdDetailedBreakdownModel';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { createDetailedBreakdownModelSpecs } from '#/src/components/AdBreakdown/createDetailedBreakdownModelSpecs';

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
