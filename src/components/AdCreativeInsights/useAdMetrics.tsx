import { useMemo } from 'react';
import { getMeasurementFields } from '#/src/components/filters/AdBreakdownFilter/useAdBreakdownFilters';
import { AD_ID_BY_PLATFORM } from '#/src/constants/Platform';
import { createBaseColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import { useModelFields } from '#/src/hooks/useModelFields';
import { useSimpleAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery';
import { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';

export const useAdMetrics = (props: { model: AdBreakdownModel; disabled?: boolean }) => {
  const { adId, model, disabled } = props;
  const { modelData } = model;
  const { modelFields } = useModelFields(modelData.config.adsAccountId);

  const breakdown = AD_ID_BY_PLATFORM[model.adsAccount?.type] || Breakdown.AD_ID;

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
