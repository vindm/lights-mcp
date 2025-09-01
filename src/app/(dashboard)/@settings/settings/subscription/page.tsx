'use client';
import { ActiveSubscription } from '#/packages/subscription/components/ActiveSubscription';
import { PaymentStautsModal } from '#/packages/subscription/components/PaymentStautsModal';
import { PageHeader } from '#/src/components/Page/PageHeader';

export default function SubscriptionPage() {
  return (
    <div data-testid='subscription-page'>
      <PageHeader
        title={'Subscription'}
        subtitle={'Manage your subscription and billing details.'}
        disableToggleSidebar
      />
      <ActiveSubscription />
      <PaymentStautsModal />
    </div>
  );
}
