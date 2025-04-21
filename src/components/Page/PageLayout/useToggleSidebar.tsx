import cookie from 'js-cookie';
import { useCallback, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';

export const HIDDEN_SIDEBAR_COOKIE_NAME = 'hiddenSidebar';

export const useToggleSidebar = ({
  resizeableSidebarWidth,
  initialHiddenSidebar
}: {
  resizeableSidebarWidth?: number;
  initialHiddenSidebar?: string;
}) => {
  const analytics = useAnalytics();
  const [hiddenSidebar, setHiddenSidebar] = useState(initialHiddenSidebar ?? '0');

  const toggleSidebar = useCallback(
    ({ temporary = false }: { temporary?: boolean } = {}) => {
      const newValue = hiddenSidebar === '0' ? '1' : '0';

      if (!temporary) {
        cookie.set(HIDDEN_SIDEBAR_COOKIE_NAME, newValue);
      }

      analytics.track(hiddenSidebar === '0' ? 'sidebar.hide' : 'sidebar.open');
      setHiddenSidebar(newValue);
    },
    [hiddenSidebar, analytics]
  );

  const sidebarWidth = hiddenSidebar === '1' ? 0 : resizeableSidebarWidth;
  const isHiddenSidebar = hiddenSidebar === '1';

  return { sidebarWidth, isHiddenSidebar, toggleSidebar };
};
