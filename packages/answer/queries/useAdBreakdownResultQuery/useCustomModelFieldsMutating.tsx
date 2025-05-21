import { useQueryClient } from '@tanstack/react-query';
import { getCustomBreakdownMutationQueryKey } from '#/packages/custom-dimension/queries/useCustomDimensionsQuery';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { isCustomDimension } from '#/packages/model-field';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';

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
      return customBreakdowns.includes(mutation.state.variables?.propertyName);
    }
  });

  return isCustomDBreakdownsMutating > 0;
};
