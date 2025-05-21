import { getUserId, getUserSid } from '#/src/api/session/user';
import { getSessionWorkspaceCreatedAt, getSessionWorkspaceId } from '#/src/api/session/workspace';

export type SessionContext = {
  sessionId: string | undefined;
  userId: string | undefined;
  workspaceId: string | undefined;
  createdAt: number | undefined;
};

export const getSessionContext = async (): Promise<SessionContext> => {
  const workspaceId = await getSessionWorkspaceId();
  const sessionId = await getUserSid();
  const userId = await getUserId();

  const createdAt =
    workspaceId && sessionId && userId ? await getSessionWorkspaceCreatedAt() : undefined;

  const session: SessionContext = {
    sessionId,
    userId,
    workspaceId,
    createdAt
  };

  return session;
};
