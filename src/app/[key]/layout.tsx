import React from 'react';

import { ChatWithDataProvider } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { ContentItemActionsProvider } from '#/packages/content-item/components/ContentItemActionsProvider';
import { WithProviders } from '#/src/api/session/WithProviders';

export const dynamic = 'force-dynamic';

export default WithProviders((props: { children: React.ReactNode }) => (
  <ChatWithDataProvider>
    <ContentItemActionsProvider>{props.children}</ContentItemActionsProvider>
  </ChatWithDataProvider>
));
