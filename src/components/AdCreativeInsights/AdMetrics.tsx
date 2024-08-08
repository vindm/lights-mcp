import React, { useMemo } from 'react';
import { generatePlaceholderItems } from '#/src/components/AdCreativeInsights/generatePlaceholderItems';
import { InsightsMetricsList } from '#/src/components/AdCreativeInsights/InsightsMetricsList';
import { InsightsSection } from '#/src/components/AdCreativeInsights/InsightsSection';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { AdCreative, AdCreativeAssetType } from '#/src/types/AdCreative';
import { ModelFieldType } from '#/src/types/ModelField';

export const AdMetrics: React.FC<{
  ad?: AdCreative;
  model: AdBreakdownModel;
  isLoading?: boolean;
}> = (props) => {
  const { ad, model, isLoading } = props;

  const { adsAccount, modelData } = model;
  const { modelFields } = useModelFields(modelData.config.adsAccountId);
  const currency = adsAccount?.currency;

  const metricsKeys = useMemo(
    () =>
      modelData.columns
        .map((column) => {
          const field = modelFields?.find((field) => field.propertyName === column.propertyName);

          if (
            !field ||
            !field.groupName ||
            [ModelFieldType.DIMENSION, ModelFieldType.CUSTOM_DIMENSION].includes(field.fieldType) ||
            (ad?.assetType !== AdCreativeAssetType.VIDEO && field.groupName === 'Video')
          ) {
            return null;
          }

          return {
            key: field.propertyName,
            name: field.name,
            group: field.groupName,
            value: ad?.[field.propertyName]
          };
        })
        .filter(Boolean),
    [ad, modelData.columns, modelFields]
  );

  const loading = !(modelFields && ad) || isLoading;

  const items = loading ? generatePlaceholderItems(12) : metricsKeys;

  const groups = items.reduce((acc, item) => {
    acc[item.group] = [...(acc[item.group] || []), item];
    return acc;
  }, {});

  return Object.keys(groups).map((group) => (
    <InsightsSection key={group} title={`${group} metrics`}>
      <InsightsMetricsList
        items={groups[group]}
        modelFields={modelFields}
        loading={loading}
        currency={currency}
      />
    </InsightsSection>
  ));
};
