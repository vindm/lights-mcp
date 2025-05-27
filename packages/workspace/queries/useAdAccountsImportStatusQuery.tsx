import { useQuery } from '@tanstack/react-query';
import { useListenForAdAccountImportStatus } from '#/packages/ads-account/hooks/useListenForAdAccountImportStatus';
import { getAdAccountsQueryUrl } from '#/packages/workspace/queries/useWorkspaceQuery';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export function useAdAccountsImportStatusQuery() {
  const workspaceId = useSessionWorkspaceId();
  const queryKey = getAdAccountsImportStatusQueryKey(workspaceId);
  const query = useQuery({
    queryKey,
    queryFn: ({ queryKey }) =>
      httpClient.get<any[]>(`${getAdAccountsQueryUrl(queryKey[1])}/import-status`),
    enabled: Boolean(workspaceId)
  });
  useListenForAdAccountImportStatus(workspaceId, query.data);
  return query;
}

export const getAdAccountsImportStatusQueryKey = (workspaceId?: string) => [
  'getAdAccountsWithImportStatus',
  workspaceId
];
