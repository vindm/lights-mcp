import { cookies } from 'next/headers';
import { THEME_COOKIE_NAME, Theme } from '../types/theme';

export const getThemeFromCookies = (): Theme => {
  const cookieStore = cookies();
  const theme = cookieStore.get(THEME_COOKIE_NAME)?.value as Theme;
  return theme || Theme.LIGHT;
};
