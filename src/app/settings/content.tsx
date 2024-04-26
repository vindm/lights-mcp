'use client';
import React from 'react';
import { Tab, TabList, Tabs } from '#/packages/ui';
import { PageHeader } from '#/src/components/Page/PageHeader';

const PAGES = {
  account: {
    id: 'account',
    path: '/account'
  }
};

export default function Content(props) {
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
      {props.children}
    </div>
  );
}
