import { useFlag } from '@unleash/nextjs';
import { useMemo } from 'react';
import { isReportContentItem } from '#/packages/content-item';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { useSubscriberQuery } from '#/packages/subscription/queries/useSubscriberQuery';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { limitsData } from '../constants/subscription-info';
import { SubscriberStatus, SubscriptionType } from '../types/Checkout';
import { Subscription } from '../types/subscription';
import { getScaledValue } from '../utils/getScaledValue';

// TODO: It's a fallback to check if we don't lie to user about amount of actual content-items.
// Need to fix DB to handle it.
const calculateContentItemReportsLeft = (
  createdReports: number,
  reportsLimit: number,
  contentItemReportsLeft?: number
) =>
  contentItemReportsLeft && contentItemReportsLeft > 0
    ? contentItemReportsLeft
    : reportsLimit - createdReports;

export const useSubscription = () => {
  const legacyReportsLimit = useFlag('superads.trial.limit');
  const [workspace] = useWorkspace();

  const { data: userInfo } = useUserQuery({ enabled: Boolean(workspace?.id) });

  const limits = legacyReportsLimit ? limitsData.legacy : limitsData.current;

  const { data: subscriptionData, isLoading } = useSubscriberQuery(workspace?.id);

  const { sidebarContentItems } = useContentItems();

  const paid =
    subscriptionData?.type &&
    [SubscriptionType.PROFESSIONAL, SubscriptionType.AGENCY].includes(subscriptionData?.type) &&
    [SubscriberStatus.ACTIVE, SubscriberStatus.TRIALING].includes(subscriptionData.status);

  const createdReports = sidebarContentItems?.filter(isReportContentItem)?.length || 0;
  const contentItemReportsLeft = calculateContentItemReportsLeft(
    createdReports,
    limits.reports,
    subscriptionData?.flags.contentItemReportsLeft
  );

  // TODO: Move price fetching to the backend
  const scaledValue = getScaledValue(subscriptionData?.currentAdsSpent || 0);
  const subscriptionCostLimit = scaledValue.value;
  const subscriptionCost = scaledValue.price;

  const subscription = useMemo<Subscription>(() => {
    if (!subscriptionData) return undefined;

    return {
      ...subscriptionData,
      paid: Boolean(paid),
      subscriptionCost,
      subscriptionCostLimit,
      flags: {
        ...subscriptionData.flags,
        contentItemReportsLeft,
        contentItemsCreation: contentItemReportsLeft > 0
      },
      subscriptionOwnerIsMe: subscriptionData.subscriptionOwnerId === userInfo?.user.id,
      limits
    };
  }, [
    subscriptionData,
    paid,
    subscriptionCost,
    subscriptionCostLimit,
    contentItemReportsLeft,
    userInfo?.user.id,
    limits
  ]);

  return { subscription, isLoading };
};
