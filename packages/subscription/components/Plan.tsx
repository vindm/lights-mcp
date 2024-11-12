'use client';

import { classNames } from '#/packages/ui';
import { SubscriptionBadge } from './SubscriptionBadge';
import { SUBSCRIPTION_TYPE_TITLE } from '../constants/subscription-info';
import { useSubscription } from '../hooks/useSubscription';
import { SubscriptionType } from '../types/Checkout';

export interface PlanProps {
  type: SubscriptionType;
  advantages: string[];
  actionsHeader: string | React.ReactNode;
  actions?: React.ReactNode;
  highlighted?: boolean;
}

export const Plan: React.FC<PlanProps> = ({
  type,
  advantages,
  actionsHeader,
  actions,
  highlighted
}) => {
  const { subscription } = useSubscription();

  const title = SUBSCRIPTION_TYPE_TITLE[type];
  const active = subscription?.type === type;

  return (
    <div
      className={classNames(
        'flex flex-col items-stretch h-full py-4 md:col-span-3',
        highlighted && 'bg-primary-1/50 px-5 rounded-lg md:col-span-4'
      )}
    >
      <div>
        <div className='flex items-center gap-2'>
          <h2 className='font-medium text-lg'>{title}</h2>
          {active && subscription?.status ? (
            <SubscriptionBadge status={subscription?.status} />
          ) : highlighted ? (
            <SubscriptionBadge label={'Recommended'} />
          ) : null}
        </div>

        <ul className='list-disc pl-0 ml-6 mt-2 h-fit md:min-h-[280px] lg:min-h-[190px]'>
          {advantages.map((advantage) => (
            <li className='mt-2' key={`${advantage.toLowerCase().replace(' ', '-')}`}>
              {advantage}
            </li>
          ))}
        </ul>
      </div>

      <div className={'mt-6 pt-6 md:border-t border-gray-300 w-full flex flex-col'}>
        {typeof actionsHeader === 'string' ? <b>{actionsHeader}</b> : actionsHeader}
        {actions}
      </div>
    </div>
  );
};
