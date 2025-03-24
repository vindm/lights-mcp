import { useQueryClient } from '@tanstack/react-query';
import { isCustomDimension } from '#/packages/model-field';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { getCustomBreakdownMutationQueryKey } from '#/src/components/CustomDimension/useCustomDimensionsQuery';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';

export const useCustomModelFieldsMutating = (props: { model: AdBreakdownModel }) => {
  const { model } = props;
  const { adsAccounts, modelData } = model;

  const { modelFieldsMap } = useModelFieldsByAdsAccounts(adsAccounts);

  const breakdowns = modelData?.config?.breakdowns || [];
  const customBreakdowns = breakdowns.filter(
    (breakdown) =>
      modelFieldsMap?.has(breakdown) && isCustomDimension(modelFieldsMap.get(breakdown))
  );

  const qc = useQueryClient();
  const isCustomDBreakdownsMutating = qc.isMutating({
    mutationKey: getCustomBreakdownMutationQueryKey(),
    predicate: (mutation) => {
      console.log('predicate', customBreakdowns.includes(mutation.state.variables?.propertyName));
      return customBreakdowns.includes(mutation.state.variables?.propertyName);
    }
  });

  return isCustomDBreakdownsMutating > 0;
};
