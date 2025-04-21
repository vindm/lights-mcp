import { useQuery } from '@tanstack/react-query';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import httpClient from '#/src/api/backendHttpClient';

export const getGeneratedTagsQueryKey = (adsAccountIds: AdsAccount['id'][]) => [
  'generated-suggestions',
  adsAccountIds
];

export const getGeneratedTagsQueryUrl = () => `/adgen/generate-suggestions`;

export const useGeneratedSuggestionsQuery = (props) => {
  const { adsAccountIds, enabled = true } = props;

  return useQuery({
    queryKey: getGeneratedTagsQueryKey(adsAccountIds),
    queryFn: ({ queryKey }) =>
      httpClient.post(getGeneratedTagsQueryUrl(), {
        accountIds: queryKey[1]
      }),
    staleTime: 1000 * 60 * 10,
    enabled
  });
};
