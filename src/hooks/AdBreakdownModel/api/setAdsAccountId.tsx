import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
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
