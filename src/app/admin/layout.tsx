import React from 'react';

import { WithAnalyticsProvider } from '#/src/libs/session/enhancers/WithAnalyticsProvider';
import { WithQueryClientProvider } from '#/src/libs/session/enhancers/WithQueryClientProvider';
import { WithToastProvider } from '#/src/libs/session/enhancers/WithToastProvider';
import { WithUserProvider } from '#/src/libs/session/enhancers/WithUserProvider';
import { WithWorkspaceProvider } from '#/src/libs/session/enhancers/WithWorkspaceProvider';
import { compose } from '#/src/utils/enhance';

export const dynamic = 'force-dynamic';

const ComposedAdminLayout = compose(
  WithUserProvider,
  WithQueryClientProvider,
  WithAnalyticsProvider,
  WithToastProvider,
  [WithWorkspaceProvider, { isWorkspaceOptional: true }]
)((props: { children: React.ReactNode }) => props.children);

export default ComposedAdminLayout;
