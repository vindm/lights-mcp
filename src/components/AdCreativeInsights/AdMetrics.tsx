import React from 'react';
import { ChartType } from '#/src/types/ChartType';
import { InsightsSection } from '#/src/components/AdCreativeInsights/InsightsSection';
import {
  generatePlaceholderItems,
  InsightsMetricsList
} from '#/src/components/AdCreativeInsights/InsightsMetricsList';
import { AdCreative, AdCreativeAssetType } from '#/src/types/AdCreative';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { NOT_MEASURABLE_MODEL_FIELDS } from '#/src/constants/modelFields';

export const AdMetrics: React.FC<{
  ad?: AdCreative;
  model: AdBreakdownModel;
  isLoading?: boolean;
}> = (props) => {
  const { ad, model, isLoading } = props;
  const { data: modelFields } = useModelFieldsQuery(model.modelData.config.adsAccountId);

  const metricsKeys = model.modelData.columns
    .map((field) => field.propertyName)
    .filter((key) => !NOT_MEASURABLE_MODEL_FIELDS.includes(key));

  const loading = !(modelFields && ad) || isLoading;

  const items = loading
    ? generatePlaceholderItems(12)
    : metricsKeys
        .map((key) => {
          const field = modelFields.find((field) => field.propertyName === key);

          return field &&
            !(ad.assetType !== AdCreativeAssetType.VIDEO && field.groupName === 'Video')
            ? {
                key,
                name: field.name,
                group: field.groupName,
                value: ad?.[key]
              }
            : null;
        })
        .filter(Boolean);

  const groups = items.reduce((acc, item) => {
    acc[item.group] = [...(acc[item.group] || []), item];
    return acc;
  }, {});

  return Object.keys(groups).map((group) => (
    <InsightsSection key={group} title={`${group} metrics`}>
      <InsightsMetricsList items={groups[group]} modelFields={modelFields} loading={loading} />
    </InsightsSection>
  ));
};
