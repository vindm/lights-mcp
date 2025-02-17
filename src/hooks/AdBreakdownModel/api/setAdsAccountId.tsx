import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { clearSort, resetPagination } from '#/src/hooks/AdBreakdownModel/utils';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const setAdsAccountId = (
  modelData: AdBreakdownSpecs,
  adsAccountIds: string[],
  context: {
    modelFiledsMap?: ModelFieldsMap;
    onAccountChange?: (context: { adsAccountIds: string[] }) => Partial<AdBreakdownSpecs['config']>;
  }
) => {
  const extend = context?.onAccountChange?.({
    adsAccountIds
  });

  return {
    ...modelData,
    config: {
      ...modelData.config,
      adsAccountIds,
      ...(extend || {})
    }
  };
};
