import { UseQueryResult, useQuery } from '@tanstack/react-query';
import type { WorkspaceWidget } from '#/packages/homepage-insights/types/WorkspaceWidget';
import httpClient from '#/src/libs/api/backendHttpClient';

export type WorkspaceWidgetsQueryKey = [string, string];
export const getWorkspaceWidgetsQueryKey = (workspaceId: string): WorkspaceWidgetsQueryKey => [
  'getWorkspaceWidgets',
  workspaceId
];
export const getWorkspaceWidgetsQueryUrl = (workspaceId: string) =>
  `/workspace/${workspaceId}/widgets`;

export function useWorkspaceWidgetsQuery(
  workspaceId?: string,
  opts?: any
): UseQueryResult<WorkspaceWidget[]> {
  return useQuery<WorkspaceWidget[]>({
    queryKey: getWorkspaceWidgetsQueryKey(workspaceId || ''),
    queryFn: () =>
      httpClient.get<WorkspaceWidget[]>(getWorkspaceWidgetsQueryUrl(workspaceId || '')),
    enabled: !!workspaceId,
    ...opts
  });
}
