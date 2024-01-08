import { useGetModelFields } from '#/src/api/datamodel';
import { InsightsSection } from '#/src/components/AdCreative/AdCreativeInsights/InsightsSection';
import {
  generatePlaceholderItems,
  InsightsMetricsList
} from '#/src/components/AdCreative/AdCreativeInsights/InsightsMetricsList';
import React from 'react';

export const AdDetails = (props) => {
  const { ad, model } = props;
  const { data: modelFields } = useGetModelFields(model.modelData.adsAccountId);

  const detailsKeys = Object.keys(ad || {}).filter((key) =>
    ['adId', 'adName', 'adsetName', 'campaignName', 'facebookPageName', 'landingPage'].includes(key)
  );

  const isLoading = !(modelFields && ad);

  const items = isLoading
    ? generatePlaceholderItems(6)
    : detailsKeys.map((key) => ({
        key,
        value: ad[key]
      }));

  return (
    <InsightsSection title={'Details'}>
      <InsightsMetricsList items={items} modelFields={modelFields} loading={isLoading} />
    </InsightsSection>
  );
};
