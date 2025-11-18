import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Role } from '#/packages/permissions';
import { Workspace } from '#/packages/workspace/types/Workspace';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export type IUserInfo = {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    profilePictureUrl?: string;
    role: Role;
    lastLogin: number;
    createdAt: number;
    updatedAt: number;
    deletedAt?: number;
  };
  isNewUser?: boolean;
};

export const getUseUserSessionQueryKey = () => ['session-user'];
export const getUseUserQueryKey = (workspaceId?: Workspace['id'] | null) =>
  workspaceId ? ['current-user', workspaceId] : ['current-user'];

// workspaceId is included as a query paramter to retrieve the user's role within the given workspace
export const getUseUserQueryUrl = (workspaceId?: Workspace['id'] | null) =>
  workspaceId ? `/user/me?workspaceId=${workspaceId}` : '/user/me';
export const getUseUpdateUserMutationUrl = () => '/user/profile';

export const useUserQuery = (opts?: { enabled?: boolean }) => {
  const currentWorkspaceId = useSessionWorkspaceId();

  return useQuery<IUserInfo>({
    queryKey: getUseUserQueryKey(currentWorkspaceId),
    queryFn: () => httpClient.get<IUserInfo>(getUseUserQueryUrl(currentWorkspaceId)),
    retry: 5,
    retryDelay: 500,
    ...opts
  });
};

export const useSetUserMutation = () =>
  useMutation({
    mutationKey: getUseUserSessionQueryKey(),
    mutationFn: () => httpClient.put<IUserInfo>(getUseUserQueryUrl(), {}),
    retry: 5,
    retryDelay: 500
  });

export const useUpdateUserMutation = () =>
  useMutation({
    mutationKey: getUseUserQueryKey(),
    mutationFn: (userInfo: IUserInfo['user']) =>
      httpClient.put<IUserInfo>(getUseUpdateUserMutationUrl(), userInfo)
  });

export const useUserProfilePictureMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);

      return httpClient.post<IUserInfo>('/user/me/profile-picture', formData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getUseUserQueryKey() });
    }
  });
};
