'use client';
import Page from '#/src/components/Page/Page';
import { DesktopSettingsSidebar } from '#/src/app/settings/sidebar';
import WorkspaceGate from '#/src/components/workspace/WorkspaceGate';
import React, { ReactNode } from 'react';
import { useSearchParams } from 'next/navigation';

export default function SettingsTemplate(props: { children: ReactNode }) {
  const searchParams = useSearchParams();
  const from = searchParams.get('from') || '/';
  //hack to get from parameter from search params.
  return (
    <WorkspaceGate>
      <Page desktopSidebar={<DesktopSettingsSidebar />} from={from}>
        {props.children}
      </Page>
    </WorkspaceGate>
  );
}
