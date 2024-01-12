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
    : metricsKeys
        .map((key) => {
          const field = modelFields.find((field) => field.propertyName === key);

          return field
            ? {
                key,
                name: field.name,
                group: field.groupName,
                value: ad[key]
              }
            : null;
        })
        .filter(Boolean);

  const groups = items.reduce((acc, item) => {
    acc[item.group] = [...(acc[item.group] || []), item];
    return acc;
  }, {});

  console.log(groups);

  return Object.keys(groups).map((group) => (
    <InsightsSection key={group} title={`${group} metrics`}>
      <InsightsMetricsList items={groups[group]} modelFields={modelFields} loading={loading} />
    </InsightsSection>
  ));
};
