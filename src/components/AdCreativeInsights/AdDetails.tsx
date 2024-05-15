import React from 'react';
import { generatePlaceholderItems } from '#/src/components/AdCreativeInsights/generatePlaceholderItems';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import type { AdCreative } from '#/src/types/AdCreative';
import { ModelField, ModelFieldType } from '#/src/types/ModelField';
import { InsightsMetricsList } from './InsightsMetricsList';
import { InsightsSection } from './InsightsSection';

export const AdDetails: React.FC<{
  ad?: AdCreative;
  model: AdBreakdownModel;
  isLoading?: boolean;
}> = (props) => {
  const { ad, model } = props;
  const { data: modelFields } = useModelFieldsQuery(model.modelData.config.adsAccountId);

  const isLoading = !(modelFields && ad);

  const detailsFields: ModelField[] =
    modelFields?.filter((field) => field.fieldType === ModelFieldType.DIMENSION) || [];

  const customDimensionFields: ModelField[] =
    modelFields?.filter((field) => field.fieldType === ModelFieldType.CUSTOM_DIMENSION) || [];

  const defaultDimensionItems = isLoading
    ? generatePlaceholderItems(8)
    : detailsFields
        .map(
          (field) =>
            typeof ad?.[field.propertyName] !== 'undefined' &&
            ad?.[field.propertyName] !== null && {
              key: field.propertyName,
              value: ad?.[field.propertyName]
            }
        )
        .filter(Boolean);

  const customDimensionItems = isLoading
    ? generatePlaceholderItems(2)
    : customDimensionFields
        .map(
          (field) =>
            typeof ad?.[field.propertyName] !== 'undefined' &&
            ad?.[field.propertyName] !== null && {
              key: field.propertyName,
              value: ad?.[field.propertyName]
            }
        )
        .filter(Boolean);

  return (
    <>
      <InsightsSection title={'Details'}>
        <InsightsMetricsList
          items={defaultDimensionItems}
          modelFields={modelFields}
          loading={isLoading}
        />
      </InsightsSection>
      {customDimensionFields?.length ? (
        <InsightsSection title={'Custom dimensions'}>
          <InsightsMetricsList
            items={customDimensionItems}
            modelFields={modelFields}
            loading={isLoading}
          />
        </InsightsSection>
      ) : null}
    </>
  );
};
