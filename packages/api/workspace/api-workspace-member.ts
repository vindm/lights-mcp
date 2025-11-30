import { useMutation, useQueryClient } from '@tanstack/react-query';
import httpClient from '#/src/libs/api/backendHttpClient';
import { ApiQueryArgs } from '../lib/api-type-utils';
import { organizationWorkspaceQueryKeys } from '../organization';

type UseJoinWorkspaceQueryArgs = ApiQueryArgs<{
  params: {
    workspaceId: string;
    organizationId: string;
  };
}>;

export const useJoinWorkspace = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ params: { workspaceId } }: UseJoinWorkspaceQueryArgs) =>
      httpClient.post(`/workspace/${workspaceId}/members`, {}),
    onSuccess: (_, { params: { organizationId } }) => {
      queryClient.invalidateQueries({
        queryKey: organizationWorkspaceQueryKeys.list(organizationId)
      });
    }
  });
};
