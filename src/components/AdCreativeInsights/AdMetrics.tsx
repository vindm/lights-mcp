import React from 'react';
import { useModelFieldsQuery } from '#/src/api/datamodel';
import { ChartType } from '#/src/types/ChartType';
import { InsightsSection } from '#/src/components/AdCreativeInsights/InsightsSection';
import {
  generatePlaceholderItems,
  InsightsMetricsList
} from '#/src/components/AdCreativeInsights/InsightsMetricsList';

export const AdMetrics = (props) => {
  const { ad, model, isLoading } = props;
  const { data: modelFields } = useModelFieldsQuery(model.modelData.adsAccountId);

  const metricsKeys = model.modelData.vizMeasurements[ChartType.TABLE];

  const loading = !(modelFields && ad) || isLoading;

  const items = loading
    ? generatePlaceholderItems(12)
    : metricsKeys.map((key) => ({
        key,
        value: ad[key]
      }));

  return (
    <InsightsSection title={'Performance metrics'}>
      <InsightsMetricsList items={items} modelFields={modelFields} loading={loading} />
    </InsightsSection>
  );
};
