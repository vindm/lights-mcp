import { getUserId, getUserSid } from '#/src/api/session/user';
import {
  getSessionWorkspace,
  getSessionWorkspaceCreatedAt,
  getSessionWorkspaceId
} from '#/src/api/session/workspace';
import { getQueryClient } from '#/src/libs/queryClient/getQueryClient';

export type SessionContext = {
  sessionId: string | undefined;
  userId: string | undefined;
  workspaceId: string | undefined;
  createdAt: number | undefined;
};

export const getSessionContext = async (): Promise<SessionContext> => {
  const queryClient = getQueryClient();

  const workspaceId = await getSessionWorkspaceId();
  const sessionId = await getUserSid();
  const userId = await getUserId();
  const { data: workspace } = await getSessionWorkspace(queryClient);

  const createdAt =
    workspace && workspaceId && sessionId && userId
      ? await getSessionWorkspaceCreatedAt()
      : undefined;

  const session: SessionContext = {
    sessionId,
    userId,
    workspaceId,
    createdAt
  };

  return session;
};
