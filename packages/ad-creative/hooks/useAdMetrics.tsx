import { useMemo } from 'react';
import { AD_ID_BY_PLATFORM } from '#/packages/ads-account/constants/Platform';
import { useSimpleAdBreakdownResultQuery } from '#/packages/answer/queries/useAdBreakdownResultQuery/useSimpleAdBreakdownResultQuery';
import { createBaseColumn } from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import { AdBreakdownModel, AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { getMeasurementFields } from '#/packages/model-field/utils';

export const useAdMetrics = (props: { model: AdBreakdownModel; disabled?: boolean }) => {
  const { adId, model, disabled } = props;
  const { modelData, adsAccounts } = model;
  const { modelFields } = useModelFieldsByAdsAccountIds(modelData.config.adsAccountIds);

  const breakdown = AD_ID_BY_PLATFORM[adsAccounts?.[0]?.type] || Breakdown.AD_ID;

  const measurementColumns = useMemo(
    () => [
      createBaseColumn(breakdown),
      ...getMeasurementFields(modelFields).map((field) => createBaseColumn(field.propertyName))
    ],
    [modelFields, breakdown]
  );

  const { data: ads, isLoading } = useSimpleAdBreakdownResultQuery(
    model.id,
    useMemo<AdBreakdownSpecs>(
      () => ({
        ...model.modelData,
        columns: measurementColumns
      }),
      [model.modelData, measurementColumns]
    ),
    ChartType.PREVIEW,
    {
      enabled: Boolean(adId),
      public: disabled,
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  );

  const metrics = ads?.result.find((res) => res[breakdown] === adId);

  return { metrics, isLoading };
};
