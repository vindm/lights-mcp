import { useQuery } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query/build/modern';
import type { AxiosError } from 'axios';
import httpClient from '#/src/api/backendHttpClient';
import { reauthenticateAdAccount } from '#/src/api/workspace';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import type { AdsAccount, Workspace } from '#/src/types/Workspace';
import { fbLogin } from '#/src/utils/loginToFacebook';

export type AdAccountsQueryKey = [string, Workspace['id'] | undefined];

export function getAdAccountsQueryKey(
  workspaceId: Workspace['id'] | undefined
): AdAccountsQueryKey {
  return ['getAdAccounts', workspaceId];
}

export function getAdAccountsQueryUrl(workspaceId: Workspace['id'] | undefined) {
  return `/workspace/${workspaceId}/ad-account`;
}

export function useAdAccountsQuery() {
  const workspaceId = useWorkspace()[0]?.id;

  return useQuery<AdsAccount[], AxiosError, AdsAccount[], AdAccountsQueryKey>({
    queryKey: getAdAccountsQueryKey(workspaceId),
    queryFn: ({ queryKey }) => httpClient.get(getAdAccountsQueryUrl(queryKey[1])),
    enabled: Boolean(workspaceId)
  });
}

export const useAdsAccountReAuthMutation = () => {
  const [workspace, setWorkspace] = useWorkspace();
  const workspaceId = workspace?.id;

  return useMutation({
    mutationFn: async (accountId: string) => {
      if (!workspaceId) {
        throw new Error('workspaceId is required');
      }

      const response: any = await fbLogin();

      return await reauthenticateAdAccount({
        workspaceId,
        accountId,
        accessToken: response.authResponse.accessToken
      });
    },
    onSuccess: (workspace: Workspace) => {
      setWorkspace(workspace);
    }
  });
};
