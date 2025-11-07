import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import httpClient from '#/src/libs/api/backendHttpClient';

export type IUserInfo = {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    profilePictureUrl?: string;
    role: 'ADMIN' | 'USER' | 'GUEST';
    lastLogin: number;
    createdAt: number;
    updatedAt: number;
    deletedAt?: number;
  };
  isNewUser?: boolean;
};

export const getUseUserSessionQueryKey = () => ['session-user'];
export const getUseUserQueryKey = () => ['current-user'];

export const getUseUserQueryUrl = () => '/user/me';
export const getUseUpdateUserMutationUrl = () => '/user/profile';

export const useUserQuery = (opts?: { enabled?: boolean }) =>
  useQuery<IUserInfo>({
    queryKey: getUseUserQueryKey(),
    queryFn: () => httpClient.get<IUserInfo>(getUseUserQueryUrl()),
    retry: 5,
    retryDelay: 500,
    ...opts
  });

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
