import React from 'react';
import { ContentItemActionsProvider } from '#/packages/content-item/components/ContentItemActionsProvider';

export const dynamic = 'force-dynamic';

export default (props: { children: React.ReactNode }) => (
  <ContentItemActionsProvider>
    <div className={'h-screen'}>{props.children}</div>
  </ContentItemActionsProvider>
);
