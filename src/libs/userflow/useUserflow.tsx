'use client';

import { format, fromUnixTime } from 'date-fns';
import { utcToZonedTime } from 'date-fns-tz';
import { useEffect } from 'react';
import userflow from 'userflow.js';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';
import { config } from '#/src/config';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export const useUserflow = () => {
  const workspaceId = useSessionWorkspaceId();

  const { data: userInfo } = useUserQuery({ enabled: Boolean(workspaceId) });

  useEffect(() => {
    if (config.userflowToken && userInfo?.user.id) {
      userflow.init(config.userflowToken);
      userflow.setResourceCenterLauncherHidden(true);

      try {
        const createdAtISO = fromUnixTime(userInfo.user.createdAt);

        const signed_up_at = format(
          utcToZonedTime(createdAtISO, 'UTC'),
          "yyyy-MM-dd'T'HH:mm:ss'Z'"
        );

        userflow.identify(userInfo.user.id, {
          name: [userInfo.user.firstName, userInfo.user.lastName].join(' '),
          email: userInfo.user.email,
          signed_up_at
        });
      } catch (e) {
        console.error(e);
      }
    }
  }, [
    userInfo?.user.id,
    userInfo?.user.createdAt,
    userInfo?.user.email,
    userInfo?.user.firstName,
    userInfo?.user.lastName
  ]);
};
