import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';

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
