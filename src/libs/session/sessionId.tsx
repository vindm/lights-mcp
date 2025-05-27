import { cookies } from 'next/headers';
import { sessionIdCookieName } from '#/src/libs/session/consts';

export const generateSessionId = () => `${Math.floor(Math.random() * 1_000_000_000)}`;

export const getSessionId = async () => {
  const sessionId = (await cookies()).get(sessionIdCookieName)?.value;

  return sessionId;
};
