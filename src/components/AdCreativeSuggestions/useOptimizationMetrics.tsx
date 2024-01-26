import { useState } from 'react';
import { getMeasurementOptions, ModelFields } from '#/src/api/datamodel';
import { AdCreativeAsset, AdCreativeAssetType } from '#/src/types/AdCreative';
import { FieldRenderFormat } from '#/src/types/ModelField';
import { AdBreakdownModelValue } from '#/src/types/AdBreakdownModel';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';

export const useOptimizationMetrics = (props: {
  modelData: AdBreakdownModelValue;
  asset?: AdCreativeAsset;
}) => {
  const { modelData, asset } = props;

  const { data: modelFields } = useModelFieldsQuery(modelData.adsAccountId);

  const optimizableFields = modelFields?.filter(
    (field) =>
      field.renderFormat !== FieldRenderFormat.USD &&
      (asset?.type === AdCreativeAssetType.VIDEO || field.groupName !== 'Video')
  );
  const measurementOptions = getMeasurementOptions(optimizableFields || []);

  const parentModalSortField = modelData.sort?.[0].field;
  const initialMetric =
    parentModalSortField &&
    optimizableFields?.some((field) => field.propertyName === parentModalSortField)
      ? parentModalSortField
      : 'ctr';

  const [metric, setMetric] = useState<ModelFields['propertyName'] | undefined>(initialMetric);

  const selectedField = modelFields?.find((f) => f.propertyName === metric);

  return {
    metric,
    setMetric,
    selectedField,
    measurementOptions
  };
};
