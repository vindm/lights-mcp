import { useQuery, useQueryClient } from '@tanstack/react-query';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { NOT_MEASURABLE_MODEL_FIELDS } from '#/packages/model-field/constants/modelFields';
import { useModelFields } from '#/packages/model-field/hooks/useModelFields';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { useStreamQueryFn } from '#/packages/ui';
import { useAdMetrics } from '#/src/components/AdCreativeInsights/useAdMetrics';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { AdCreative } from '#/src/types/AdCreative';

const normalizeAdData = (
  ad: AdCreative & { imageUrl?: string },
  modelFields?: ModelField[],
  currency?: string
) => ({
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
          [field.name]: formatValueFull(value, field.renderFormat, currency)
        };
      }
      return acc;
    }, {})
});

export const useAdCreativeSuggestionStreamQuery = (props: {
  modelData: AdBreakdownSpecs;
  adsAccount: AdsAccount;
  metric?: string;
  ad: AdCreative & { imageUrl?: string };
  refAds: (AdCreative & { imageUrl?: string })[];
  isLoading?: boolean;
}) => {
  const { adsAccount, modelData, metric, ad, refAds, isLoading } = props;

  const { modelFields, modelFieldsMap } = useModelFields(modelData.config.adsAccountId);
  const currency = adsAccount.currency;

  const selectedField = metric && modelFieldsMap?.get(metric);

  const queryClient = useQueryClient();
  const queryKey = [
    'asset-suggestions',
    metric,
    ad?.adId,
    ad?.imageUrl,
    ...refAds.map((ad) => ad.adId)
  ] as string[];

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
      refAds: refAds.map((ad) => normalizeAdData(ad, modelFields, currency))
    })
  });

  const { data } = useQuery<string>({
    queryKey,
    queryFn: () => queryClient.getQueryData(queryKey) || queryFn(),
    enabled: Boolean(!isLoading && ad && refAds?.length > 0)
  });

  return {
    data,
    error,
    isLoading: isStreamLoading
  };
};
