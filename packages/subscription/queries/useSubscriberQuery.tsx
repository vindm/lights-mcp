import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import backendHttpClient from '#/src/libs/api/backendHttpClient';
import { Subscriber, SubscriberStatus, SubscriptionType } from '../types/Checkout';

export type SubscriberQueryKey = [string, Workspace['id'] | null | undefined];

export const getSubscriberQueryKey = (workspaceId?: Workspace['id'] | null): SubscriberQueryKey => [
  'subscriber',
  workspaceId
];

export const getSubscriberQueryUrl = (workspaceId?: Workspace['id'] | null) =>
  workspaceId ? `/subscriber/${workspaceId}` : '';

export const selectSubscriber = (data: Subscriber | null): Subscriber | null => {
  if (!data) {
    return {
      type: SubscriptionType.COMMUNITY,
      flags: {
        contentItemReportsLeft: 1,
        aiDimension: false,
        multiAccount: false,
        contentItemsCreation: false
      },
      status: SubscriberStatus.FREE,
      currentAdsSpent: 0
    };
  }

  return {
    ...data,
    flags:
      data.type === SubscriptionType.PROFESSIONAL
        ? {
            ...data.flags,
            contentItemReportsLeft: 99999999,
            aiDimension: true,
            multiAccount: true,
            contentItemsCreation: true
          }
        : data.flags
  };
};

export const useSubscriberQuery = (workspaceId?: Workspace['id'] | null, opts?: any) => {
  return useQuery<Subscriber | null, AxiosError, Subscriber | null, SubscriberQueryKey>({
    queryKey: getSubscriberQueryKey(workspaceId),
    queryFn: ({ queryKey }) =>
      queryKey[1] && backendHttpClient.get(getSubscriberQueryUrl(queryKey[1])),
    enabled: Boolean(workspaceId),
    select: selectSubscriber,
    ...opts
  });
};
