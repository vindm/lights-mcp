import { useMemo } from 'react';
import { AD_ID_BY_PLATFORM } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import type { ContentItem } from '#/packages/content-item/types/ContentItem';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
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
import { Breakdown } from '#/src/types/Breakdown';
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
      createBaseColumn(AD_ID_BY_PLATFORM[adsAccounts?.[0]?.type] || Breakdown.AD_ID),
      createBaseColumn(Breakdown.AD_ACCOUNT_ID),
      createBaseColumn(Breakdown.AD_NAME),
      createBaseColumn(Breakdown.CALL_TO_ACTION_TYPE),
      createBaseColumn(Breakdown.HEADLINE),
      createBaseColumn(Breakdown.COPY),
      createBaseColumn(Breakdown.ASSET_TYPE),
      createBaseColumn(Breakdown.LANDING_PAGE),
      createBaseColumn(Breakdown.THUMBNAIL_URL)
    ] as AdBreakdownSpecsColumn[]
  });

export const useAdCreativeModel = (props: {
  id: ContentItem['id'];
  adsAccounts: AdsAccount[];
  breakdown?: Breakdown;
  modelData?: AdBreakdownSpecs;
  assetType?: AdCreative['assetType'];
}): AdBreakdownModel => {
  const { id, adsAccounts, breakdown, modelData, assetType } = props;

  const { modelFields } = useModelFieldsByAdsAccountIds(modelData?.config.adsAccountIds);

  const input = useMemo<AdBreakdownSpecs | undefined>(
    () =>
      modelData && modelFields?.length && adsAccounts?.length
        ? createAdCreativeModelSpecs(adsAccounts, breakdown, modelData, modelFields, assetType)
        : undefined,
    [breakdown, modelData, modelFields, adsAccounts, assetType]
  );

  return useAdBreakdownModel(id, input);
};
