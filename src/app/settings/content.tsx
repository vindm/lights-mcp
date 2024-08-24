'use client';

import React from 'react';
import { Tab, TabList, Tabs } from '#/packages/ui';
import { PageHeader } from '#/src/components/Page/PageHeader';

const Content: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div>
      <PageHeader title={'Settings'} />
      <Tabs className={'border-b'}>
        <TabList>
          <Tab id={'account'}>Account</Tab>
          <Tab id={''}>Members</Tab>
          <Tab>Workspaces</Tab>
        </TabList>
      </Tabs>
      {children}
    </div>
  );
};

export default Content;
