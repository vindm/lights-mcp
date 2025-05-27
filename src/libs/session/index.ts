import { getSessionId } from '#/src/libs/session/sessionId';
import { getSessionUid } from '#/src/libs/session/user/sessionUid';
import { getSessionWorkspaceCreatedAt } from '#/src/libs/session/workspace/workspaceCreatedAt';
import { getSessionWorkspaceId } from '#/src/libs/session/workspace/workspaceId';

export type SessionContext = {
  sessionId: string | undefined;
  userId: string | undefined;
  workspaceId: string | undefined;
  createdAt: number | undefined;
};

export const getSessionContext = async (): Promise<SessionContext> => {
  const workspaceId = await getSessionWorkspaceId();
  const sessionId = await getSessionId();
  const userId = (await getSessionUid()) || sessionId;
  const createdAt = await getSessionWorkspaceCreatedAt();

  const session: SessionContext = {
    sessionId,
    userId,
    workspaceId,
    createdAt
  };

  return session;
};
