import React from 'react';
import { AnalyticsProvider } from '#/packages/analytics';
import { config } from '#/src/config';
import { getSessionUid } from '#/src/libs/session/user/sessionUid';
import { getSessionWorkspaceId } from '#/src/libs/session/workspace/workspaceId';
import { Enhancer } from '#/src/utils/enhance';

export const WithAnalyticsProvider: Enhancer = (Component) => async (props) => {
  const { writeKey = config.analyticsApiKey, ...rest } = props;

  const userId = await getSessionUid();
  const workspaceId = await getSessionWorkspaceId();

  return (
    <AnalyticsProvider writeKey={writeKey} userId={userId} workspaceId={workspaceId}>
      <Component {...rest} />
    </AnalyticsProvider>
  );
};
