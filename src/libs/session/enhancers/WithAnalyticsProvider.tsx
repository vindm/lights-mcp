import React from 'react';
import { AnalyticsProvider } from '#/packages/analytics';
import { config } from '#/src/config';

export const WithAnalyticsProvider = (Component: any) => async (props: any) => {
  const { writeKey = config.analyticsApiKey, ...rest } = props;

  return (
    <AnalyticsProvider writeKey={writeKey}>
      <Component {...rest} />
    </AnalyticsProvider>
  );
};
