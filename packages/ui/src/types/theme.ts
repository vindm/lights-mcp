export enum Theme {
  SYSTEM = 'system',
  LIGHT = 'light',
  DARK = 'dark'
}

export const THEME_COOKIE_NAME = 'theme';
export const THEME_COOKIE_OPTIONS = {
  path: '/',
  expires: 365, // 1 year in days
  sameSite: 'lax' as const
};
