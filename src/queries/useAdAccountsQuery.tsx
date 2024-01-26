import { useQuery } from '@tanstack/react-query';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import httpClient from '#/src/api/backendHttpClient';

export function getAdAccountsQueryKey(workspaceId: string) {
  return ['getAdAccounts', workspaceId];
}

export function getAdAccountsQueryUrl(workspaceId: string) {
  return `/workspace/${workspaceId}/ad-account`;
}

export function useAdAccountsQuery() {
  const workspaceId = useWorkspace()[0]?.id;

  return useQuery({
    queryKey: getAdAccountsQueryKey(workspaceId!),
    queryFn: ({ queryKey }) => httpClient.get<any[]>(getAdAccountsQueryUrl(queryKey[1])),
    enabled: Boolean(workspaceId)
  });
}
