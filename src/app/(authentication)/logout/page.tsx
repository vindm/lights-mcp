'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState, useTransition } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { AuthRedirecting } from '#/packages/authentication/components/AuthRedirecting';
import { URL_FROM_PARAM } from '#/src/libs/session/consts';
import { logoutAction } from '#/src/libs/session/logoutAction';

export default function LogoutPage() {
  const analytics = useAnalytics();
  const searchParams = useSearchParams();
  const from = searchParams?.get(URL_FROM_PARAM);
  const [_, startTransition] = useTransition();
  const triggeredRef = useRef(false);
  const [redirecting, setRedirecting] = useState<string | null>(null);

  const triggered = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    if (triggeredRef.current) {
      return;
    }
    triggeredRef.current = true;

    startTransition(async () => {
      await analytics.reset();
      await logoutAction();

      setRedirecting(
        from
          ? from === '/signup'
            ? '/signup'
            : `/login?${URL_FROM_PARAM}=${from ?? ''}`
          : '/login'
      );
    });
  }, []);

  useEffect(() => {
    if (redirecting && !triggered.current) {
      if (redirecting === pathname) {
        window.location.reload();
      } else {
        window.location.replace(redirecting);
      }
    }
  }, [redirecting, pathname]);

  return <AuthRedirecting msg='Logging out...' />;
}
