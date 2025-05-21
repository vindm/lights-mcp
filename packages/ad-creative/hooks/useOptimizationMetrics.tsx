import { useMemo, useState } from 'react';
import { AdCreativeAsset, AdCreativeAssetType } from '#/packages/ad-creative/types/AdCreative';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { FieldRenderFormat, ModelField } from '#/packages/model-field/types/ModelField';
import { getMeasurementFields } from '#/packages/model-field/utils';
import { getMeasurementOptions } from '#/packages/model-field/utils/getMeasurementOptions';

export const useOptimizationMetrics = (props: {
  modelData: AdBreakdownSpecs;
  asset?: AdCreativeAsset;
}) => {
  const { modelData, asset } = props;

  const { modelFields, modelFieldsMap } = useModelFieldsByAdsAccountIds(
    modelData.config.adsAccountIds
  );

  const optimizableFields = getMeasurementFields(modelFields)?.filter(
    (field) =>
      field.renderFormat !== FieldRenderFormat.USD &&
      field.renderFormat !== FieldRenderFormat.MONEY &&
      (asset?.type === AdCreativeAssetType.VIDEO || field.groupName !== 'Video')
  );
  const measurementOptions = useMemo(
    () => getMeasurementOptions(optimizableFields || [], modelData.config.breakdowns),
    [optimizableFields, modelData.config.breakdowns]
  );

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
