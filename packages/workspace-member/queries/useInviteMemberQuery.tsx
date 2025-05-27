import { useQuery } from '@tanstack/react-query';
import { WorkspaceInvite } from '#/packages/workspace/types/WorkspaceInvite';
import httpClient from '#/src/libs/api/backendHttpClient';
import { defaultAxiosRetry } from '#/src/libs/axios/defaultAxiosRetry';

export function useInviteMemberQuery(uuid: string) {
  return useQuery({
    queryFn: () => httpClient.get<WorkspaceInvite>(`/invite/${uuid}`),
    queryKey: ['invite', uuid],
    retry: defaultAxiosRetry
  });
}
