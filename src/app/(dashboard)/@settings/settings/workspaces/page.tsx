'use client';
import { AnimatePresence } from 'framer-motion';
import React, { useState } from 'react';
import { DialogTrigger } from 'react-aria-components';
import { Button } from '#/packages/ui';
import CreateWorkspaceModal from '#/packages/workspace/components/CreateWorkspaceModal';
import { WorkspaceSnippet } from '#/packages/workspace/components/WorkspaceSnippet';
import { useUserWorkspaces } from '#/packages/workspace/hooks/useUserWorkspaces';
import { PageHeader } from '#/src/components/Page/PageHeader';

export const dynamic = 'force-dynamic';

export default function WorkspacesPage() {
  const { workspaces, isLoading } = useUserWorkspaces();

  const [createWorkspaceModalOpen, setCreateWorkspaceModalOpen] = useState(false);

  return (
    <div data-testid='workspaces-page'>
      <PageHeader
        title={'Workspaces'}
        subtitle={
          'Workspaces are special user accounts that can be shared with multiple people. They have their own Members, Data Sources, and etc.'
        }
        actions={
          <DialogTrigger>
            <Button
              color={'primary'}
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
        disableToggleSidebar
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
