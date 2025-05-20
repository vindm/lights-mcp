import { useQuery } from '@tanstack/react-query';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import httpClient from '#/src/api/backendHttpClient';
import { useTaggingPromptVersions } from '#/src/components/filters/breakdown/useTaggingPromptVersions';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useUserQuery } from '#/src/queries/useUserQuery';

export const getGeneratedTagsQueryKey = (adsAccounts: AdsAccount[]) => [
  'generated-suggestions',
  adsAccounts.map((adsAccount: AdsAccount) => ({ id: adsAccount.id, type: adsAccount.type }))
];

export const getGeneratedTagsQueryUrl = () => `/adgen/generate-suggestions`;

export const useGeneratedSuggestionsQuery = (props) => {
  const { adsAccounts, enabled = true } = props;

  const { data: user } = useUserQuery();
  const workspace = useWorkspace()?.[0];

  const promptVersions = useTaggingPromptVersions();

  return useQuery({
    queryKey: getGeneratedTagsQueryKey(adsAccounts),
    queryFn: ({ queryKey }) =>
      httpClient.post(getGeneratedTagsQueryUrl(), {
        ads_accounts: queryKey[1],
        user: {
          id: user?.user.id,
          name: [user?.user.firstName, user?.user.lastName].join(' '),
          email: user?.user.email
        },
        workspace: {
          id: workspace?.id,
          name: workspace?.name
        },
        prompt_versions: promptVersions
      }),
    staleTime: 1000 * 60 * 10,
    enabled
  });
};
