import { cookies } from 'next/headers';
import { userIdCookieName } from '#/src/libs/session/consts';

export const getSessionUid = async () => (await cookies()).get(userIdCookieName)?.value;
