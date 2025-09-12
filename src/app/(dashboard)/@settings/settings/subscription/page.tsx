'use client';
import { redirect, useSearchParams } from 'next/navigation';
import { isReportContentItem } from '#/packages/content-item';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { ActiveSubscription } from '#/packages/subscription/components/ActiveSubscription';
import { PaymentStautsModal } from '#/packages/subscription/components/PaymentStautsModal';
import { PaymentParams } from '#/packages/subscription/constants/stripe';
import { PageHeader } from '#/src/components/Page/PageHeader';

export default function SubscriptionPage() {
  const searchParams = useSearchParams();
  const { sidebarContentItems } = useContentItems();
  const paymentParam = searchParams.get('payment');
  const reportToDemoProSubscriptionId = sidebarContentItems.find((item) =>
    isReportContentItem(item)
  )?.id;

  if (paymentParam === PaymentParams.SUCCESS && reportToDemoProSubscriptionId) {
    return redirect(`/report/${reportToDemoProSubscriptionId}?pro=1`);
  }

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
