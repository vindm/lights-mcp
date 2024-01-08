import { useGetModelFields } from '#/src/api/datamodel';
import { ChartType } from '#/src/types/ChartType';
import { InsightsSection } from '#/src/components/AdCreative/AdCreativeInsights/InsightsSection';
import {
  generatePlaceholderItems,
  InsightsMetricsList
} from '#/src/components/AdCreative/AdCreativeInsights/InsightsMetricsList';
import React from 'react';

export const AdMetrics = (props) => {
  const { ad, model } = props;
  const { data: modelFields } = useGetModelFields(model.modelData.adsAccountId);

  const metricsKeys = model.modelData.vizMeasurements[ChartType.TABLE];

  const isLoading = !(modelFields && ad);

  const items = isLoading
    ? generatePlaceholderItems(12)
    : metricsKeys.map((key) => ({
        key,
        value: ad[key]
      }));

  return (
    <InsightsSection title={'Performance metrics'}>
      <InsightsMetricsList items={items} modelFields={modelFields} loading={isLoading} />
    </InsightsSection>
  );
};
