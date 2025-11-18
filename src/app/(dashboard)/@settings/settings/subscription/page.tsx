'use client';
import { redirect, useSearchParams } from 'next/navigation';
import { useAnalytics } from '#/packages/analytics';
import { isCategorizationReportContentItem, isReportContentItem } from '#/packages/content-item';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { ActiveSubscription } from '#/packages/subscription/components/ActiveSubscription';
import { PaymentStautsModal } from '#/packages/subscription/components/PaymentStautsModal';
import { PaymentParams } from '#/packages/subscription/constants/stripe';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import { PageHeader } from '#/src/components/Page/PageHeader';

export default function SubscriptionPage() {
  const searchParams = useSearchParams();
  const analytics = useAnalytics();
  const { subscription } = useSubscription();
  const { sidebarContentItems } = useContentItems();
  const paymentParam = searchParams.get('payment');
  const source = searchParams.get('source');
  const reportToDemoProSubscriptionId = sidebarContentItems.find((item) =>
    isReportContentItem(item)
  )?.id;
  const categorizationReportToDemoProSubscriptionId = sidebarContentItems.find((item) =>
    isCategorizationReportContentItem(item)
  )?.id;

  if (paymentParam === PaymentParams.SUCCESS && reportToDemoProSubscriptionId) {
    analytics.track(`subscription.checkout.${paymentParam}`, {
      subscriptionType: SubscriptionType.PROFESSIONAL,
      subscriptionCost: subscription?.subscriptionCost,
      paywallType: source
    });

    const url = `/report/${reportToDemoProSubscriptionId}?pro=1${
      categorizationReportToDemoProSubscriptionId
        ? `&categorizationReportId=${categorizationReportToDemoProSubscriptionId}`
        : ''
    }`;

    return redirect(url);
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
