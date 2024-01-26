import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { ModelFields } from '#/src/api/datamodel';
import type { AdCreative } from '#/src/types/AdCreative';
import { NOT_MEASURABLE_MODEL_FIELDS } from '#/src/constants/modelFields';
import useStreamQueryFn from '#/src/hooks/useStreamQuery';
import { getFullMetricValueLabel } from '#/src/components/metrics/utils';
import { AdBreakdownModelValue } from '#/src/types/AdBreakdownModel';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';

const normalizeAdData = (ad: AdCreative & { imageUrl?: string }, modelFields?: ModelFields[]) => ({
  title: ad.title,
  body: ad.body,
  cta: ad.cta || 'Learn more',
  imageUrl: ad.imageUrl,
  metrics: Object.keys(ad)
    .filter((key) => !NOT_MEASURABLE_MODEL_FIELDS.includes(key))
    .reduce((acc, key) => {
      const field = modelFields?.find((field) => field.propertyName === key);
      const value = ad[key];

      if (field) {
        return {
          ...acc,
          [field.name]: getFullMetricValueLabel(value, field.renderFormat)
        };
      }
      return acc;
    }, {})
});

export const useAdCreativeSuggestionStreamQuery = (props: {
  modelData: AdBreakdownModelValue;
  metric?: string;
  ad: AdCreative & { imageUrl?: string };
  refAds: (AdCreative & { imageUrl?: string })[];
  isLoading?: boolean;
}) => {
  const { modelData, metric, ad, refAds, isLoading } = props;

  const { data: modelFields } = useModelFieldsQuery(modelData.adsAccountId);

  const selectedField = modelFields?.find((f) => f.propertyName === metric);

  const queryClient = useQueryClient();
  const queryKey = [
    'asset-suggestions',
    metric,
    ad?.adId,
    ad?.imageUrl,
    ...refAds.map((ad) => ad.adId)
  ];

  const {
    queryFn,
    error,
    isLoading: isStreamLoading
  } = useStreamQueryFn({
    queryKey,
    url: '/api/ad-suggestion-stream',
    method: 'POST',
    body: JSON.stringify({
      metric: selectedField?.name,
      ad: normalizeAdData(ad, modelFields),
      refAds: refAds.map((ad) => normalizeAdData(ad, modelFields))
    })
  });

  const { data } = useQuery<string>(
    queryKey,
    () => queryClient.getQueryData(queryKey) || queryFn(),
    {
      enabled: Boolean(!isLoading && ad && refAds?.length > 0)
    }
  );

  return {
    data,
    error,
    isLoading: isStreamLoading
  };
};
