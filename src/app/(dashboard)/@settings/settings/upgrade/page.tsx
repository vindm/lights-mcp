'use client';

import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { Upgrade } from '#/packages/subscription/components/Upgrade';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PageHeader } from '#/src/components/Page/PageHeader';

export default function UpgradePage() {
  const router = useRouter();
  const { subscription, isLoading } = useSubscription();

  useEffect(() => {
    if (!isLoading && subscription?.paid) {
      router.push('/settings/subscription');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subscription]);

  return (
    <div data-testid='upgrade-page'>
      <PageHeader title={'Superads plans'} disableToggleSidebar />
      <Upgrade />
    </div>
  );
}
