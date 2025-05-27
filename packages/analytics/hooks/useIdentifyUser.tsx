'use client';
import { fetchUserAttributes } from 'aws-amplify/auth';
import { AnalyticsClient, useAnalytics } from '#/packages/analytics';

export const identifyUser = async (analytics: AnalyticsClient) => {
  try {
    const userAttributes = await fetchUserAttributes();

    await analytics.identifyUser(userAttributes);

    return userAttributes;
  } catch (e) {
    console.error('User identification failed', e);
    throw e;
  }
};

export const useIdentifyUser = () => {
  const analytics = useAnalytics();

  return async () => identifyUser(analytics);
};
