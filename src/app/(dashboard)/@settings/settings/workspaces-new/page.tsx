'use client';
import { AnimatePresence } from 'framer-motion';
import React, { useCallback, useState } from 'react';
import { DialogTrigger } from 'react-aria-components';
import { useAnalytics } from '#/packages/analytics';
import { useReadOrganizationWorkspaces } from '#/packages/api/organization/api-organization-workspace';
import { useContentItemsActionsContext } from '#/packages/content-item/components/ContentItemActionsProvider';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';
import { Button } from '#/packages/ui';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';
import CreateWorkspaceModal from '#/packages/workspace/components/CreateWorkspaceModal';
import { WorkspaceSnippet } from '#/packages/workspace/components/WorkspaceSnippet';
import { PageHeader } from '#/src/components/Page/PageHeader';

export const dynamic = 'force-dynamic';

export default function WorkspacesNewPage() {
  const { subscription } = useSubscription();
  const { paywallTrigger } = useContentItemsActionsContext();
  const analytics = useAnalytics();

  const { data: currentUser, isLoading: isReadUserLoading } = useUserQuery();
  const { data: workspaces = [], isLoading: isReadOrganizationWorkspacesLoading } =
    useReadOrganizationWorkspaces(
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

  const isLoading = isReadOrganizationWorkspacesLoading || isReadUserLoading;

  const [createWorkspaceModalOpen, setCreateWorkspaceModalOpen] = useState(false);

  const handleWorkspaceAdd = useCallback(() => {
    if (workspaces.length >= 1 && !subscription?.paid) {
      paywallTrigger(PAYWALL_TYPE.ADDITIONAL_WORKSPACE);
      analytics.track('upgrade.paywall', {
        currentSubscription: subscription?.type,
        paywallType: PAYWALL_TYPE.ADDITIONAL_WORKSPACE
      });
      return;
    }
    setCreateWorkspaceModalOpen(true);
  }, [workspaces, paywallTrigger, analytics, subscription?.type, subscription?.paid]);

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
              onClick={handleWorkspaceAdd}
              isDisabled={isLoading}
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
