import React from 'react';

import { WithAnalyticsProvider } from '#/src/libs/session/enhancers/WithAnalyticsProvider';
import { WithFlagProvider } from '#/src/libs/session/enhancers/WithFlagProvider';
import { WithQueryClientProvider } from '#/src/libs/session/enhancers/WithQueryClientProvider';
import { WithToastProvider } from '#/src/libs/session/enhancers/WithToastProvider';
import { WithUserProvider } from '#/src/libs/session/enhancers/WithUserProvider';
import { compose } from '#/src/utils/enhance';

export const dynamic = 'force-dynamic';

const ComposedPublicLayout = compose(
  [WithUserProvider, { isUserOptional: true }],
  WithQueryClientProvider,
  WithAnalyticsProvider,
  WithFlagProvider,
  WithToastProvider
)((props: { children: React.ReactNode }) => props.children);

export default ComposedPublicLayout;
