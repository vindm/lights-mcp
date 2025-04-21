import { SunIcon } from '@heroicons/react/24/outline';
import cookie from 'js-cookie';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Badge } from '../../components';
import { THEME_COOKIE_NAME, THEME_COOKIE_OPTIONS, Theme } from '../../types/theme';

export const useTheme = () => {
  const [themeState, setThemeState] = useState<Theme>(() => {
    if (typeof window === 'undefined') {
      return Theme.SYSTEM;
    }
    return (cookie.get(THEME_COOKIE_NAME) as Theme) || Theme.LIGHT;
  });

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
    cookie.set(THEME_COOKIE_NAME, newTheme, THEME_COOKIE_OPTIONS);
  }, []);

  useEffect(() => {
    const applyTheme = () => {
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.body.classList.remove(Theme.DARK, Theme.LIGHT, Theme.SYSTEM);

      if (themeState === Theme.SYSTEM) {
        const systemTheme = isDark ? Theme.DARK : Theme.LIGHT;
        document.body.classList.add(systemTheme);
      } else {
        document.body.classList.add(themeState);
      }
    };

    applyTheme();
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', applyTheme);

    return () => {
      mediaQuery.removeEventListener('change', applyTheme);
    };
  }, [themeState]);

  const themeSwitchMenu = useMemo(
    () => ({
      id: 'switch-theme',
      icon: <SunIcon className='h-4 w-4 text-gray-400 group-hover:text-gray-500' />,
      label: (
        <div className='flex items-center gap-x-2 justify-center'>
          <span>Appearance</span>
          <Badge
            type={'rounded'}
            size={'sm'}
            className={'font-medium shadow-none text-[10px] py-0 px-1.5'}
          >
            Alpha
          </Badge>
        </div>
      ),
      tip: 'Dark mode is currently in alpha',
      buttonProps: {
        className: 'font-normal'
      },
      submenu: [
        {
          id: 'switch-theme-system',
          label: 'System',
          onClick: () => setTheme(Theme.SYSTEM),
          current: themeState === Theme.SYSTEM
        },
        {
          id: 'switch-theme-light',
          label: 'Light',
          onClick: () => setTheme(Theme.LIGHT),
          current: themeState === Theme.LIGHT
        },
        {
          id: 'switch-theme-dark',
          label: 'Dark',
          onClick: () => setTheme(Theme.DARK),
          current: themeState === Theme.DARK
        }
      ]
    }),
    [setTheme, themeState]
  );

  return { themeSwitchMenu };
};
