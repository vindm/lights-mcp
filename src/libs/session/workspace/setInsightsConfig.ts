'use server';

import { cookies } from 'next/headers';
import { insightsConfigCookieName } from '../consts';

export async function setInsightsConfig({ insightsConfig }: { insightsConfig: any }) {
  const cookieStore = await cookies();

  if (insightsConfig) {
    const insightsConfigString = JSON.stringify(insightsConfig);
    cookieStore.set(insightsConfigCookieName, insightsConfigString, {
      path: '/',
      httpOnly: true
    });
  } else {
    cookieStore.delete(insightsConfigCookieName);
  }
}
