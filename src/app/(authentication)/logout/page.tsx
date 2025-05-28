'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useTransition } from 'react';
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

  useEffect(() => {
    if (triggeredRef.current) {
      return;
    }
    triggeredRef.current = true;

    startTransition(async () => {
      await analytics.reset();
      await logoutAction({});

      window.location.replace(
        from
          ? from === '/signup'
            ? '/signup'
            : `/login?${URL_FROM_PARAM}=${from ?? ''}`
          : '/login'
      );
    });
  }, []);

  return <AuthRedirecting msg='Logging out...' />;
}
