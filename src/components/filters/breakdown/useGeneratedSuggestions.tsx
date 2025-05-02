import { useQuery } from '@tanstack/react-query';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import httpClient from '#/src/api/backendHttpClient';

export const getGeneratedTagsQueryKey = (adsAccounts: AdsAccount[]) => [
  'generated-suggestions',
  adsAccounts.map((adsAccount: AdsAccount) => ({ id: adsAccount.id, type: adsAccount.type }))
];

export const getGeneratedTagsQueryUrl = () => `/adgen/generate-suggestions`;

export const useGeneratedSuggestionsQuery = (props) => {
  const { adsAccounts, enabled = true } = props;

  return useQuery({
    queryKey: getGeneratedTagsQueryKey(adsAccounts),
    queryFn: ({ queryKey }) =>
      httpClient.post(getGeneratedTagsQueryUrl(), {
        ads_accounts: queryKey[1]
      }),
    staleTime: 1000 * 60 * 10,
    enabled
  });
};
