import { ActiveSubscription } from '#/packages/subscription/components/ActiveSubscription';
import { PaymentStautsModal } from '#/packages/subscription/components/PaymentStautsModal';
import { PageHeader } from '#/src/components/Page/PageHeader';

export default function SubscriptionPage() {
  return (
    <div>
      <PageHeader title={'Subscription'} />
      <ActiveSubscription />
      <PaymentStautsModal />
    </div>
  );
}
