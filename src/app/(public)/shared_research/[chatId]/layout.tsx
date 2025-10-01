import React from 'react';

export const dynamic = 'force-dynamic';

export default (props: { children: React.ReactNode }) => (
  <div className={'h-screen'}>{props.children}</div>
);
