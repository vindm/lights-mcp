'use client';
import React from 'react';
import { DialogTrigger } from 'react-aria-components';
import { Button } from '#/packages/ui';
import { PageHeader } from '#/src/components/Page/PageHeader';
import CreateWorkspaceModal from '#/src/components/workspace/CreateWorkspaceModal';
import { WorkspaceSnippet } from '#/src/components/workspace/WorkspaceSnippet';
import { useUserWorkspaces } from '#/src/hooks/useUserWorkspaces';

export default function Page() {
  const { workspaces, isLoading } = useUserWorkspaces();

  return (
    <div>
      <PageHeader
        title={'Workspaces'}
        subtitle={
          'Workspaces are special user accounts that can be shared with multiple people. They have their own Members, Data Sources, and etc.'
        }
        actions={
          <DialogTrigger>
            <Button color={'secondary'}>Add workspace</Button>
            <CreateWorkspaceModal />
          </DialogTrigger>
        }
      />

      <div className='flex flex-1 flex-col gap-y-2 overflow-hidden sm:min-w-[640px]'>
        {isLoading ? (
          <>
            <WorkspaceSnippet isLoading />
            <WorkspaceSnippet isLoading />
            <WorkspaceSnippet isLoading />
          </>
        ) : (
          workspaces?.map((it, index) => (
            <WorkspaceSnippet
              key={it.workspace.id}
              index={index}
              workspace={it.workspace}
              workspaceInvite={it.workspaceInvite}
            />
          ))
        )}
      </div>
    </div>
  );
}
