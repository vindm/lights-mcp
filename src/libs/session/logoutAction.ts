'use server';

import { cookies } from 'next/headers';
import { THEME_COOKIE_NAME } from '#/packages/ui/src/types/theme';
import {
  workspaceLatestSelectedAdsAccountIdCookieName,
  workspacePreferencesCookieName
} from '#/src/libs/session/consts';

const whitelist = [
  THEME_COOKIE_NAME,
  'hiddenSidebar',
  'nav-sidebar-width',
  workspaceLatestSelectedAdsAccountIdCookieName,
  workspacePreferencesCookieName
];

export async function logoutAction() {
  const cookieStore = await cookies();

  cookieStore.getAll().forEach((cookie) => {
    if (whitelist.every((excluded) => cookie.name.startsWith(excluded))) {
      return;
    }
    cookieStore.delete(cookie.name);
  });
}
