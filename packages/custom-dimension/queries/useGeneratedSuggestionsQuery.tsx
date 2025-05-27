import { useQuery } from '@tanstack/react-query';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useTaggingPromptVersions } from '#/packages/custom-dimension/hooks/useTaggingPromptVersions';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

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
