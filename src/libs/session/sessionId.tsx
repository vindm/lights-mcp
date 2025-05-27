import { cookies } from 'next/headers';
import { sessionIdCookieName } from '#/src/libs/session/consts';

export const generateSessionId = () => `${Math.floor(Math.random() * 1_000_000_000)}`;

export const getSessionId = async () => {
  // set in middleware.ts
  let sessionId = (await cookies()).get(sessionIdCookieName)?.value;

  if (!sessionId) {
    sessionId = generateSessionId();
    (await cookies()).set(sessionIdCookieName, sessionId, { path: '/' });
  }

  return sessionId;
};
