import { InsightsSection } from '#/src/components/AdCreativeInsights/InsightsSection';
import {
  generatePlaceholderItems,
  InsightsMetricsList
} from '#/src/components/AdCreativeInsights/InsightsMetricsList';
import React from 'react';
import { AdCreative } from '#/src/types/AdCreative';
import { Breakdown } from '#/src/types/Breakdown';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';

export const AdDetails: React.FC<{
  ad?: AdCreative;
  model: AdBreakdownModel;
  isLoading?: boolean;
}> = (props) => {
  const { ad, model } = props;
  const { data: modelFields } = useModelFieldsQuery(model.modelData.config.adsAccountId);

  const detailsKeys = Object.keys(ad || {}).filter((key) =>
    [
      Breakdown.AD_ID,
      Breakdown.AD_NAME,
      Breakdown.ADSET_NAME,
      Breakdown.CAMPAIGN_NAME,
      Breakdown.FACEBOOK_PAGE_NAME,
      Breakdown.LANDING_PAGE
    ].includes(key as Breakdown)
  );

  const isLoading = !(modelFields && ad);

  const items = isLoading
    ? generatePlaceholderItems(6)
    : detailsKeys.map((key) => ({
        key,
        value: ad?.[key]
      }));

  return (
    <InsightsSection title={'Details'}>
      <InsightsMetricsList items={items} modelFields={modelFields} loading={isLoading} />
    </InsightsSection>
  );
};
