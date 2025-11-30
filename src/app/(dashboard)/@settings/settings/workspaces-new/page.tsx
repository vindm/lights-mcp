'use client';
import { AnimatePresence } from 'framer-motion';
import React, { useState } from 'react';
import { DialogTrigger } from 'react-aria-components';
import { useReadOrganizationWorkspaces } from '#/packages/api/organization/api-organization-workspace';
import { Button } from '#/packages/ui';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';
import CreateWorkspaceModal from '#/packages/workspace/components/CreateWorkspaceModal';
import { WorkspaceSnippet } from '#/packages/workspace/components/WorkspaceSnippet';
import { PageHeader } from '#/src/components/Page/PageHeader';

export const dynamic = 'force-dynamic';

export default function WorkspacesNewPage() {
  const { data: currentUser } = useUserQuery();
  const { data: workspaces, isLoading } = useReadOrganizationWorkspaces(
    {
      params: {
        includeAll: currentUser?.user?.role === 'ADMIN',
        includePending: true,
        includeMembers: true
      }
    },
    {
      enabled: !!currentUser
    }
  );

  const [createWorkspaceModalOpen, setCreateWorkspaceModalOpen] = useState(false);

  return (
    <div data-testid='workspaces-page'>
      <PageHeader
        title={'Workspaces'}
        subtitle={
          'Workspaces are where you manage all your ad accounts, reports, boards, and team members.'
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
              <WorkspaceSnippet isLoading={false} key={it.id} index={index} workspace={it} />
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
