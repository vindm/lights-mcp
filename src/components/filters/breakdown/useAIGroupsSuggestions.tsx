import { UseQueryOptions, useQueries } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { format } from 'date-fns';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ModelField } from '#/packages/model-field';
import { useComponentInitialized } from '#/packages/ui';
import { NAMING_CONVENTION_TAGS, NAMING_CONVENTION_TAG_LABELS } from '#/src/api/adNamingTags/enums';
import httpClient from '#/src/api/backendHttpClient';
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

const processNamingTagsResult = (
  suggestedDimensionsData: Suggestion,
  { category, adAccountIds }: { category: NAMING_CONVENTION_TAGS; adAccountIds: AdsAccount['id'][] }
): Partial<CustomDimension> =>
  suggestedDimensionsData && {
    ...suggestedDimensionsData,
    name: NAMING_CONVENTION_TAG_LABELS[category],
    propertyName: category,
    breakdownType: CustomDimensionType.GROUP_EXPRESSION,
    expressions: suggestedDimensionsData?.expressions.map((expression) => ({
      ...expression,
      rules: expression.rules.map((rule) => ({
        ...rule,
        adAccountIds
      }))
    }))
  };

const getNamingTagsQueryKey = (
  category: NAMING_CONVENTION_TAGS,
  adsAccountIds: AdsAccount['id'][]
): [string, NAMING_CONVENTION_TAGS, AdsAccount['id'][], string] => [
  'suggestions',
  category,
  adsAccountIds,
  format(new Date(), 'yyyy-MM-dd')
];

const getNamingTagsQueryUrl = (
  category: NAMING_CONVENTION_TAGS,
  adsAccountIds: AdsAccount['id'][]
) => `/generate-naming-tags?category=${category}&accountIds=${adsAccountIds.join(',')}`;

export const useAIGroupsSuggestions = (props) => {
  const { adsAccountIds, enabled = true } = props;

  const isInit = useComponentInitialized();

  const dimensionsQueries = useQueries<TQueries>({
    queries: [
      NAMING_CONVENTION_TAGS.PARTNER
      // NAMING_CONVENTION_TAGS.VERSION,
      // NAMING_CONVENTION_TAGS.PROMOTION,
      // NAMING_CONVENTION_TAGS.PRODUCT,
      // NAMING_CONVENTION_TAGS.TARGET,
      // NAMING_CONVENTION_TAGS.AUDIENCE,
      // NAMING_CONVENTION_TAGS.OBJECTIVE,
      // NAMING_CONVENTION_TAGS.AD_FORMAT,
      // NAMING_CONVENTION_TAGS.GEO
    ].map((category) => ({
      queryKey: getNamingTagsQueryKey(category, adsAccountIds),
      queryFn: ({ queryKey }) =>
        httpClient.get(getNamingTagsQueryUrl(queryKey[1], queryKey[2])).then((res) =>
          processNamingTagsResult(res, {
            category: queryKey[1],
            adAccountIds: queryKey[2]
          })
        ),
      enabled: isInit && enabled
    }))
  });

  return dimensionsQueries;
};
