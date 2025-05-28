'use client';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { startTransition, useCallback, useContext } from 'react';
import { IUserInfo, getUseUserQueryKey, useUserQuery } from '#/packages/user/queries/useUserQuery';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import { setUserAction } from '#/src/libs/session/user/setUserAction';
import { UserContext } from '#/src/libs/session/user/UserProvider';

export const useUser = (): [
  IUserInfo | null | undefined,
  (user: IUserInfo | null, opts?: { redirectTo?: string; setCookies?: string }) => void,
  boolean
] => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { userId, setUserId } = useContext(UserContext);
  const { data: user, isLoading } = useUserQuery({ enabled: Boolean(userId) });

  const setUser = useCallback(
    (userInfo: IUserInfo | null, opts?: { redirectTo?: string; setCookies?: boolean }) => {
      startTransition(async () => {
        // causes server navigation with updated cookie
        if (opts?.setCookies !== false) {
          await setUserAction({
            userId: userInfo?.user?.id ?? null,
            createdAt: userInfo?.user?.createdAt ?? null,
            redirectTo: opts?.redirectTo
          });
        }
      });

      if (!opts?.redirectTo) {
        if (userInfo) {
          queryClient.setQueryData(getUseUserQueryKey(), userInfo);
        }
        setUserId(userInfo?.user?.id || null);
      }
    },
    [queryClient, router, setUserId]
  );

  return [user, setUser, isLoading];
};

export const useUserId = (): IUserInfo['user']['id'] | null => {
  const contextId: IUserInfo['user']['id'] | null = useSessionUserId();
  const userId: Workspace['id'] | undefined = useUser()[0]?.user?.id;

  return userId || contextId;
};

export const useSessionUserId = () => {
  const context = useContext(UserContext);

  const { userId } = context;

  return userId;
};
