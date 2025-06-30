import { Button, ButtonProps } from '#/packages/ui';
import { TRIAL_DAYS } from '../constants/subscription-info';
import { useShyCheckout } from '../hooks/useShyCheckout';
import { useSubscription } from '../hooks/useSubscription';
import { SubscriberStatus } from '../types/Checkout';

export const UpgradeButton: React.FC<ButtonProps> = (props) => {
  const { subscription } = useSubscription();
  const { shyLoading, handleClick } = useShyCheckout({
    enabled:
      subscription?.cancelAtPeriodEnd ||
      (subscription?.status !== SubscriberStatus.ACTIVE &&
        subscription?.status !== SubscriberStatus.TRIALING)
  });

  return (
    <Button
      wFull
      color={'primary'}
      weight={'solid'}
      size={'lg'}
      className={'justify-center'}
      isLoading={shyLoading}
      onClick={handleClick}
      {...props}
    >
      {subscription?.status === SubscriberStatus.CANCELLED || subscription?.cancelAtPeriodEnd
        ? 'Upgrade now'
        : `Start ${TRIAL_DAYS}-day free trial`}
    </Button>
  );
};
