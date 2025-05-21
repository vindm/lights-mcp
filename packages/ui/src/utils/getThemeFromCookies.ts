import { cookies } from 'next/headers';
import { THEME_COOKIE_NAME, Theme } from '../types/theme';

export const getThemeFromCookies = async (): Promise<Theme> => {
  const cookieStore = await cookies();
  const theme = cookieStore.get(THEME_COOKIE_NAME)?.value as Theme;
  return theme || Theme.LIGHT;
};
