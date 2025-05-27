'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useTransition } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { AuthRedirecting } from '#/packages/authentication/components/AuthRedirecting';
import { URL_FROM_PARAM } from '#/src/libs/session/consts';
import { logoutAction } from '#/src/libs/session/logoutAction';

export default function LogoutPage() {
  const analytics = useAnalytics();
  const searchParams = useSearchParams();
  const from = searchParams?.get(URL_FROM_PARAM);
  const [_, startTransition] = useTransition();

  useEffect(() => {
    startTransition(async () => {
      await analytics.reset();
      await logoutAction({
        redirectTo: from ? `/login?${URL_FROM_PARAM}=${from ?? ''}` : '/login'
      });
    });
  }, []);

  return <AuthRedirecting msg='Logging out...' />;
}
