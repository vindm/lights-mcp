import React from 'react';

import { ContentItemActionsProvider } from '#/packages/content-item/components/ContentItemActionsProvider';
import { WithProviders } from '#/src/api/session/WithProviders';

export const dynamic = 'force-dynamic';

export default WithProviders((props: { children: React.ReactNode }) => (
  <ContentItemActionsProvider>{props.children}</ContentItemActionsProvider>
));
