'use client';
import React from 'react';
import jsCookie from 'js-cookie';
import { cookies } from 'next/headers';
import type { Workspace } from '#/src/types/Workspace';
import { SessionContext } from '#/src/context/session/SessionContext';
import { useQueryClient } from '@tanstack/react-query';
import { useAnalytics } from '#/src/app/analytics';
import { getWorkspaceQueryKey, useWorkspaceQuery } from '#/src/queries/useWorkspaceQuery';

const getWorkspaceCookie = () =>
  typeof window === 'undefined' ? cookies().get('workspaceId')?.value : jsCookie.get('workspaceId');

const useWorkspace = (): [Workspace | null | undefined, (workspace: Workspace | null) => void] => {
  const context = React.useContext(SessionContext);
  const analytics = useAnalytics();
  const queryClient = useQueryClient();

  const { workspaceId = getWorkspaceCookie(), setWorkspaceId } = context;
  const { data: workspace } = useWorkspaceQuery(workspaceId, {});

  const setWorkspace = (workspace: Workspace | null) => {
    if (workspace) {
      analytics.group(workspace.id, { name: workspace.name, website: workspace.website });
      queryClient.setQueryData(getWorkspaceQueryKey(workspace.id), workspace);
    }

    setWorkspaceId(workspace?.id || null);
  };

  if (context === null) {
    throw new Error('useWorkspace must be used within a SessionProvider');
  }

  return [workspace, setWorkspace];
};

export { useWorkspace };
