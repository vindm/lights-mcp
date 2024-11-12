import { Badge, classNames } from '#/packages/ui';
import { SUBSCRIPTION_BADGES } from '../constants/subscription-info';
import { SubscriberStatus } from '../types/Checkout';

export const SubscriptionBadge: React.FC<{
  label?: string;
  status?: SubscriberStatus;
  className?: string;
}> = ({ status, label, className }) => {
  const badge = status ? SUBSCRIPTION_BADGES[status] : undefined;

  if (!badge && !label) {
    return null;
  }

  return (
    <Badge
      size={'sm'}
      color={badge?.color || 'primary'}
      className={classNames('py-0.5 px-1 mt-0.5 tracking-wide', className)}
    >
      {label || badge?.title}
    </Badge>
  );
};
