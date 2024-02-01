import { useState } from 'react';
import { AdCreativeAsset, AdCreativeAssetType } from '#/src/types/AdCreative';
import { FieldRenderFormat, ModelField } from '#/src/types/ModelField';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { getMeasurementOptions } from '#/src/components/metrics/utils';

export const useOptimizationMetrics = (props: {
  modelData: AdBreakdownSpecs;
  asset?: AdCreativeAsset;
}) => {
  const { modelData, asset } = props;

  const { data: modelFields } = useModelFieldsQuery(modelData.config.adsAccountId);

  const optimizableFields = modelFields?.filter(
    (field) =>
      field.renderFormat !== FieldRenderFormat.USD &&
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

  const selectedField = modelFields?.find((f) => f.propertyName === metric);

  return {
    metric,
    setMetric,
    selectedField,
    measurementOptions
  };
};
