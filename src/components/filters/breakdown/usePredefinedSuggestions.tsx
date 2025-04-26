import { UseQueryOptions, useQueries } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { format } from 'date-fns';
import { useEffect, useMemo, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Breakdown, ModelField } from '#/packages/model-field';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { firstLetterUp } from '#/packages/ui';
import httpClient from '#/src/api/backendHttpClient';
import {
  NAMING_CONVENTION_TAGS,
  NAMING_CONVENTION_TAG_LABELS
} from '#/src/app/adgen/adNamingTags/enums';
import {
  CustomDimension,
  CustomDimensionType,
  DimensionFilterExpression
} from '#/src/types/CustomDimension';

type Suggestion = {
  name: string;
  description: string;
  expressions: DimensionFilterExpression[];
  renderFormat: ModelField['renderFormat'];
};
type TQueries = UseQueryOptions<
  Suggestion,
  AxiosError,
  Suggestion,
  [string, NAMING_CONVENTION_TAGS, AdsAccount['id'][], string]
>[];

export const processNamingTagsResult = (
  suggestedDimensionsData: Suggestion,
  { tag, adAccountIds }: { tag: string | NAMING_CONVENTION_TAGS; adAccountIds: AdsAccount['id'][] }
): Partial<CustomDimension> | null => {
  return suggestedDimensionsData
    ? {
        ...suggestedDimensionsData,
        name: suggestedDimensionsData.name || NAMING_CONVENTION_TAG_LABELS[tag],
        propertyName: `customAi${firstLetterUp(
          (suggestedDimensionsData.name || NAMING_CONVENTION_TAG_LABELS[tag])
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '')
        )}` as Breakdown,
        breakdownType: CustomDimensionType.SIMPLIFIED_EXPRESSION,
        expressions: suggestedDimensionsData?.expressions.map((expression) => ({
          ...expression,
          rules: expression.rules.map((rule) => ({
            ...rule,
            adAccountIds
          }))
        })),
        tag
      }
    : null;
};

export const getNamingTagsQueryKey = (
  tag: string,
  adsAccountIds: AdsAccount['id'][]
): [string, string, AdsAccount['id'][], string] => [
  'suggestions',
  tag,
  adsAccountIds,
  format(new Date(), 'yyyy-MM-dd')
];

export const getNamingTagsQueryUrl = () => `/adgen/generate-dimension`;

const MAX_CONCURRENT = 4;

export const usePredefinedSuggestions = (props: {
  adsAccountIds: AdsAccount['id'][];
  tags: string[];
  enabled?: boolean;
  limit?: number;
  chunkSize?: number;
}) => {
  const {
    adsAccountIds,
    tags: initialTags,
    enabled = true,
    limit,
    chunkSize = MAX_CONCURRENT
  } = props;

  const [enabledIndexes, setEnabledIndexes] = useState<number[]>([]);
  const { subscription } = useSubscription();

  const tags = useMemo(() => {
    return subscription?.paid ? initialTags : initialTags.slice(0, 4);
  }, [initialTags, subscription?.paid]);

  const dimensionsQueries = useQueries<TQueries>({
    queries: tags.map((tag, index) => ({
      queryKey: getNamingTagsQueryKey(tag, adsAccountIds),
      queryFn: ({ queryKey }) =>
        httpClient
          .post(getNamingTagsQueryUrl(), {
            prompt: queryKey[1],
            accountIds: queryKey[2]
          })
          .then((res) =>
            processNamingTagsResult(res, {
              tag: queryKey[1],
              adAccountIds: queryKey[2]
            })
          ),
      retry: 3,
      enabled: enabled && enabledIndexes.includes(index) && limit > index,
      refetchOnMount: false,
      refetchOnWindowFocus: false
    }))
  });

  useEffect(() => {
    if (!enabled) return;

    const loadingCount = dimensionsQueries.filter((q) => q.isLoading).length;

    // Add new queries if below MAX_CONCURRENT
    if (loadingCount < chunkSize) {
      setEnabledIndexes((prev) =>
        dimensionsQueries.findIndex((_, index) => !prev.includes(index)) > -1
          ? [...prev, dimensionsQueries.findIndex((_, index) => !prev.includes(index))]
          : prev
      );
    }
  }, [dimensionsQueries, enabled, chunkSize]);

  return dimensionsQueries;
};
