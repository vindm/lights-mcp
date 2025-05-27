'use client';
import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useContext } from 'react';
import { IUserInfo, getUseUserQueryKey, useUserQuery } from '#/packages/user/queries/useUserQuery';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import { UserContext } from '#/src/libs/session/user/UserProvider';

export const useUser = (): [
  IUserInfo | null | undefined,
  (user: IUserInfo | null) => void,
  boolean
] => {
  const queryClient = useQueryClient();

  const { userId, setUserId } = useContext(UserContext);
  const { data: user, isLoading } = useUserQuery({ enabled: Boolean(userId) });

  const setUser = useCallback(
    (userInfo: IUserInfo | null) => {
      if (userInfo) {
        queryClient.setQueryData(getUseUserQueryKey(), userInfo);
      }

      setUserId(userInfo?.user?.id || null);
    },
    [queryClient, setUserId]
  );

  return [user, setUser, isLoading];
};

export const useUserId = (): IUserInfo['user']['id'] | null => {
  const contextId: IUserInfo['user']['id'] | null = useSessionUserId();
  const workspaceId: Workspace['id'] | undefined = useUser()[0]?.user?.id;

  return workspaceId || contextId;
};

export const useSessionUserId = () => {
  const context = useContext(UserContext);

  const { userId } = context;

  return userId;
};
