import React from 'react';
import { WithAnalyticsProvider } from '#/src/libs/session/enhancers/WithAnalyticsProvider';
import { WithQueryClientProvider } from '#/src/libs/session/enhancers/WithQueryClientProvider';
import { WithUserProvider } from '#/src/libs/session/enhancers/WithUserProvider';
import { compose } from '#/src/utils/enhance';

export const dynamic = 'force-dynamic';

const ComposedLayout = compose(
  [WithUserProvider, { isUserOptional: true }],
  WithQueryClientProvider,
  WithAnalyticsProvider
)((props: { children: React.ReactNode }) => props.children);

export default ComposedLayout;
