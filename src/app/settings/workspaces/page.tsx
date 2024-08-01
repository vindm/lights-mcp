'use client';
import { AnimatePresence } from 'framer-motion';
import React, { useState } from 'react';
import { DialogTrigger } from 'react-aria-components';
import { Button } from '#/packages/ui';
import { PageHeader } from '#/src/components/Page/PageHeader';
import CreateWorkspaceModal from '#/src/components/workspace/CreateWorkspaceModal';
import { WorkspaceSnippet } from '#/src/components/workspace/WorkspaceSnippet';
import { useUserWorkspaces } from '#/src/hooks/useUserWorkspaces';

export default function Page() {
  const { workspaces, isLoading } = useUserWorkspaces();

  const [createWorkspaceModalOpen, setCreateWorkspaceModalOpen] = useState(false);

  return (
    <div>
      <PageHeader
        title={'Workspaces'}
        subtitle={
          'Workspaces are special user accounts that can be shared with multiple people. They have their own Members, Data Sources, and etc.'
        }
        actions={
          <DialogTrigger>
            <Button
              color={'secondary'}
              size={'md'}
              id={'create-workspace-btn'}
              onClick={() => setCreateWorkspaceModalOpen(true)}
            >
              Add workspace
            </Button>
            <CreateWorkspaceModal
              show={createWorkspaceModalOpen}
              setOpen={setCreateWorkspaceModalOpen}
            />
          </DialogTrigger>
        }
      />

      <div className='flex flex-1 flex-col gap-y-2 overflow-hidden sm:min-w-[640px]'>
        <AnimatePresence initial={false}>
          {isLoading ? (
            <>
              <WorkspaceSnippet isLoading />
              <WorkspaceSnippet isLoading />
              <WorkspaceSnippet isLoading />
            </>
          ) : (
            workspaces?.map((it, index) => (
              <WorkspaceSnippet
                isLoading={false}
                key={it.workspace.id}
                index={index}
                workspace={it.workspace}
                workspaceInvite={it.workspaceInvite}
              />
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
