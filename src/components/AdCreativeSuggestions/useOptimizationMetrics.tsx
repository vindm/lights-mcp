import { useState } from 'react';
import { getMeasurementFields } from '#/src/components/filters/AdBreakdownFilter/useAdBreakdownFilters';
import { getMeasurementOptions } from '#/src/components/metrics/utils';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { AdCreativeAsset, AdCreativeAssetType } from '#/src/types/AdCreative';
import { FieldRenderFormat, ModelField } from '#/src/types/ModelField';

export const useOptimizationMetrics = (props: {
  modelData: AdBreakdownSpecs;
  asset?: AdCreativeAsset;
}) => {
  const { modelData, asset } = props;

  const { modelFields, modelFieldsMap } = useModelFields(modelData.config.adsAccountId);

  const optimizableFields = getMeasurementFields(modelFields)?.filter(
    (field) =>
      field.renderFormat !== FieldRenderFormat.USD &&
      field.renderFormat !== FieldRenderFormat.MONEY &&
      (asset?.type === AdCreativeAssetType.VIDEO || field.groupName !== 'Video')
  );
  const measurementOptions = getMeasurementOptions(optimizableFields || []);

  const parentModalSortField = modelData.config.sort?.[0]?.propertyName;
  const initialMetric =
    parentModalSortField &&
    optimizableFields?.some((field) => field.propertyName === parentModalSortField)
      ? parentModalSortField
      : 'ctr';

  const [metric, setMetric] = useState<ModelField['propertyName'] | undefined>(initialMetric);

  const selectedField = metric && modelFieldsMap?.get(metric);

  return {
    metric,
    setMetric,
    selectedField,
    measurementOptions
  };
};
