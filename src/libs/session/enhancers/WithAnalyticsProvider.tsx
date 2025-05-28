import React from 'react';
import { AnalyticsProvider } from '#/packages/analytics';
import { config } from '#/src/config';
import { Enhancer } from '#/src/utils/enhance';

export const WithAnalyticsProvider: Enhancer = (Component) => async (props) => {
  const { writeKey = config.analyticsApiKey, ...rest } = props;

  return (
    <AnalyticsProvider writeKey={writeKey}>
      <Component {...rest} />
    </AnalyticsProvider>
  );
};
