'use client';
import React from 'react';
import { Skeleton } from '#/packages/ui';
import { useMembersQuery } from '#/packages/workspace-member/queries/useMembersQuery';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { AddMemberModalTriggerButton } from './AddMemberModalTriggerButton';
import { Content } from './content';

export const dynamic = 'force-dynamic';

function WorkspaceMembersPage() {
  const { data, isLoading, isSuccess } = useMembersQuery();
  const [workspace] = useWorkspace();

  return (
    <div data-testid='workspace-members-page'>
      <PageHeader
        title={'Members'}
        subtitle={
          'Manage members and grant them access to create and edit analytics reports seamlessly'
        }
        actions={
          <Skeleton active={isLoading}>
            <AddMemberModalTriggerButton
              hasOrganization={!!workspace?.organizationId}
              existingUsers={data}
            />
          </Skeleton>
        }
        disableToggleSidebar
      />

      <div className={'flex min-w-full gap-x-8 gap-y-8 xl:items-start max-xl:flex-col'}>
        <Content data={data} isLoading={isLoading} isSuccess={isSuccess} />
      </div>
    </div>
  );
}

export default WorkspaceMembersPage;
