import { useMemo } from 'react';
import { AD_ID_BY_PLATFORM } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import type { ContentItem } from '#/packages/content-item/types/ContentItem';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import type {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AdBreakdownSpecsFilter
} from '#/src/types/AdBreakdownModel';
import type { AdCreative } from '#/src/types/AdCreative';
import { ChartType } from '#/src/types/ChartType';
import { useAdBreakdownModel } from '../../hooks/AdBreakdownModel/useAdBreakdownModel';
import { createBaseColumn } from '../../hooks/AdBreakdownModel/utils/columns';

const createAdCreativeModelSpecs = (
  adsAccounts: AdsAccount[],
  breakdown: Breakdown | undefined,
  modelData: AdBreakdownSpecs
): AdBreakdownSpecs =>
  structuredClone({
    ...modelData,
    config: {
      ...modelData.config,
      sort: [
        {
          propertyName: AD_ID_BY_PLATFORM[adsAccounts?.[0]?.type] || Breakdown.AD_ID,
          direction: 'DESC'
        }
      ],
      breakdown: AD_ID_BY_PLATFORM[adsAccounts?.[0]?.type] || Breakdown.AD_ID,
      selectedVisualization: ChartType.PREVIEW,
      dynamicFilters: [
        breakdown && {
          operator: LOGICAL_OPERATOR.AND,
          conditions: [
            {
              propertyName: modelData.config.breakdown,
              operator: STRING_COMPARISON.EQUALS,
              value: breakdown
            }
          ]
        }
      ].filter(Boolean) as AdBreakdownSpecsFilter[]
    },
    columns: [
      AD_ID_BY_PLATFORM[adsAccounts?.[0]?.type] || Breakdown.AD_ID,
      Breakdown.PLATFORM,
      Breakdown.AD_ACCOUNT_ID,
      Breakdown.AD_NAME,
      Breakdown.LANDING_PAGE,
      Breakdown.FACEBOOK_PAGE_ID,
      Breakdown.FACEBOOK_PAGE_NAME,
      Breakdown.CREATIVE,
      Breakdown.ASSET_TYPE,
      Breakdown.CALL_TO_ACTION_TYPE,
      Breakdown.HEADLINE,
      Breakdown.COPY,
      Breakdown.LIKES,
      Breakdown.COMMENTS,
      Breakdown.SHARES
    ].map((key) => createBaseColumn(key)) as AdBreakdownSpecsColumn[]
  });

export const useAdCreativeModel = (props: {
  id: ContentItem['id'];
  adsAccounts: AdsAccount[];
  breakdown?: Breakdown;
  modelData?: AdBreakdownSpecs;
  assetType?: AdCreative['assetType'];
}): AdBreakdownModel => {
  const { id, adsAccounts, breakdown, modelData } = props;

  const { modelFields } = useModelFieldsByAdsAccountIds(modelData?.config.adsAccountIds);

  const input = useMemo<AdBreakdownSpecs | undefined>(
    () =>
      modelData && modelFields?.length && adsAccounts?.length
        ? createAdCreativeModelSpecs(adsAccounts, breakdown, modelData)
        : undefined,
    [breakdown, modelData, adsAccounts]
  );

  return useAdBreakdownModel(id, input);
};
