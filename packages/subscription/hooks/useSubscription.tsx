import { useQueryClient } from '@tanstack/react-query';
import { useContext, useMemo } from 'react';
import { isReportContentItem } from '#/packages/content-item';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { useSubscriberQuery } from '#/packages/subscription/queries/useSubscriberQuery';
import { getWorkspaceQueryKey } from '#/packages/workspace/queries/useWorkspaceQuery';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { SessionContext } from '#/src/context/session/SessionContext';
import { useUserQuery } from '#/src/queries/useUserQuery';
import { REPORTS_LIMIT } from '../constants/subscription-info';
import { SubscriptionType } from '../types/Checkout';
import { getScaledValue } from '../utils/getScaledValue';

// TODO: It's a fallback to check if we don't lie to user about amount of actual content-items.
// Need to fix DB to handle it.
const calculateContentItemReportsLeft = (
  createdReports: number,
  contentItemReportsLeft?: number
) =>
  contentItemReportsLeft && contentItemReportsLeft > 0
    ? contentItemReportsLeft
    : REPORTS_LIMIT - createdReports;

export const useSubscription = () => {
  const context = useContext(SessionContext);
  const queryClient = useQueryClient();

  if (context === null) {
    throw new Error('useSubscription must be used within a SessionProvider');
  }

  const workspace = queryClient.getQueryData(getWorkspaceQueryKey(context.workspaceId));
  const { data: userInfo } = useUserQuery();
  const { data: subscriptionData, isLoading } = useSubscriberQuery(workspace?.id);
  const { sidebarContentItems } = useContentItems();

  const createdReports = sidebarContentItems.filter(isReportContentItem).length;
  const contentItemReportsLeft = calculateContentItemReportsLeft(
    createdReports,
    subscriptionData?.flags.contentItemReportsLeft
  );

  // TODO: Move price fetching to the backend
  const scaledValue = getScaledValue(subscriptionData?.currentAdsSpent || 0);
  const subscriptionCostLimit = scaledValue.value;
  const subscriptionCost = scaledValue.price;

  const subscription = useMemo(() => {
    if (!subscriptionData) return undefined;

    return {
      ...subscriptionData,
      paid: [SubscriptionType.PROFESSIONAL, SubscriptionType.AGENCY].includes(
        subscriptionData.type
      ),
      subscriptionCost,
      subscriptionCostLimit,
      flags: {
        ...subscriptionData.flags,
        contentItemReportsLeft,
        contentItemsCreation: contentItemReportsLeft > 0
      },
      subscriptionOwnerIsMe: subscriptionData.subscriptionOwnerId === userInfo?.user.id
    };
  }, [
    subscriptionData,
    subscriptionCost,
    subscriptionCostLimit,
    contentItemReportsLeft,
    userInfo?.user.id
  ]);

  return { subscription, isLoading };
};
