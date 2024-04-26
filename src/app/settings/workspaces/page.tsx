'use client';
import React from 'react';
import { DialogTrigger } from 'react-aria-components';
import { Button } from '#/packages/ui';
import { WorkspaceSnippet } from '#/src/app/settings/workspaces/WorkspaceSnippet';
import { PageHeader } from '#/src/components/Page/PageHeader';
import CreateWorkspaceModal from '#/src/components/workspace/CreateWorkspaceModal/CreateWorkspaceModal';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { usePendingWorkspacesQuery, useWorkspacesQuery } from '#/src/queries/useWorkspacesQuery';

export default function Page() {
  const workspacesQuery = useWorkspacesQuery({});
  const pendingWorkspacesQuery = usePendingWorkspacesQuery({});
  const [workspace, setWorkspace] = useWorkspace();

  return (
    <div>
      <PageHeader
        title={'Workspaces'}
        subtitle={
          'Organizations are special user accounts that can be shared with multiple people. They have their own Members, Data Sources'
        }
        actions={
          <DialogTrigger>
            <Button color={'secondary'}>Add workspace</Button>
            <CreateWorkspaceModal />
          </DialogTrigger>
        }
      />

      <div className='flex flex-1 flex-col gap-y-2 overflow-hidden sm:min-w-[640px]'>
        {pendingWorkspacesQuery.data?.map((it, index) => (
          <WorkspaceSnippet
            index={index}
            key={it.id}
            workspace={it.workspace}
            workspaceInvite={it}
          />
        ))}
        {workspacesQuery.isSuccess ? (
          workspacesQuery.data?.map((it, index) => (
            <WorkspaceSnippet index={index} key={it.id} workspace={it} />
          ))
        ) : workspacesQuery.isLoading ? (
          <>
            <WorkspaceSnippet isLoading />
            <WorkspaceSnippet isLoading />
          </>
        ) : null}
      </div>
    </div>
  );
}
