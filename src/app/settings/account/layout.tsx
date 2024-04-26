'use client';
import React from 'react';
import { Tab, TabList, Tabs } from '#/packages/ui';
import { PageHeader } from '#/src/components/Page/PageHeader';

export default function Layout(props) {
  return (
    <div>
      <PageHeader title={'Account'} />
      <Tabs className={'border-b'}>
        <TabList>
          <Tab id={'account'}>Profile</Tab>
          <Tab id={''}>Workspaces</Tab>
        </TabList>
      </Tabs>
      {props.children}
    </div>
  );
}
