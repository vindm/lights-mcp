import { useQuery } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import type { AdsAccount, Workspace } from '#/src/types/Workspace';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import httpClient from '#/src/api/backendHttpClient';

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
