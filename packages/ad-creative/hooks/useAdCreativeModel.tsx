import { useMemo } from 'react';
import { AD_ID_BY_PLATFORM } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import type { ContentItem } from '#/packages/content-item/types/ContentItem';
import { useAdBreakdownModel } from '#/packages/model/hooks/AdBreakdownModel/useAdBreakdownModel';
import { createBaseColumn } from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import type {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AdBreakdownSpecsFilter
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { LOGICAL_OPERATOR, STRING_COMPARISON } from '#/src/components/filters/filter/enums';

const createAdCreativeModelSpecs = (
  adsAccounts: AdsAccount[],
  adBreakdownData: any,
  modelData: AdBreakdownSpecs
): AdBreakdownSpecs => {
  const currentBreakdowns = modelData.config.breakdowns.map(
    (br) => modelData.columns.find((c) => c.customBreakdown && c.propertyName === br) || br
  );

  return structuredClone({
    ...modelData,
    config: {
      ...modelData.config,
      sort: [
        {
          propertyName: AD_ID_BY_PLATFORM[adsAccounts?.[0]?.type] || Breakdown.AD_ID,
          direction: 'DESC'
        }
      ],
      breakdowns: [AD_ID_BY_PLATFORM[adsAccounts?.[0]?.type] || Breakdown.AD_ID],
      selectedVisualization: ChartType.PREVIEW,
      dynamicFilters: currentBreakdowns
        ?.map((breakdown) => ({
          operator: LOGICAL_OPERATOR.AND,
          conditions:
            typeof breakdown === 'string'
              ? [
                  {
                    propertyName: breakdown as string,
                    operator: STRING_COMPARISON.IN,
                    value: [adBreakdownData[breakdown]]
                  }
                ]
              : breakdown.customBreakdown.find(
                  (exp) => exp.groupName === adBreakdownData[breakdown.propertyName]
                )?.rules[0].conditions || []
        }))
        .filter(Boolean) as AdBreakdownSpecsFilter[]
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
};

export const useAdCreativeModel = (props: {
  id: ContentItem['id'];
  adsAccounts: AdsAccount[];
  modelData?: AdBreakdownSpecs;
  adBreakdownData: any;
}): AdBreakdownModel => {
  const { id, adsAccounts, adBreakdownData, modelData } = props;

  const { modelFields } = useModelFieldsByAdsAccountIds(modelData?.config.adsAccountIds);

  const input = useMemo<AdBreakdownSpecs | undefined>(
    () =>
      modelData && modelFields?.length && adsAccounts?.length
        ? createAdCreativeModelSpecs(adsAccounts, adBreakdownData, modelData)
        : undefined,
    [adBreakdownData, modelData, adsAccounts, modelFields?.length]
  );

  return useAdBreakdownModel(id, input);
};
