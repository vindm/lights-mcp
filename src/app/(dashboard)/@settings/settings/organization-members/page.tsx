'use client';

import React from 'react';
import { useReadOrganizationMembers } from '#/packages/api/organization';
import { Skeleton } from '#/packages/ui';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { AddMemberModalTriggerButton } from './AddMemberModalTriggerButton';
import { Content } from './content';

export const dynamic = 'force-dynamic';

function OrganizationMembersPage() {
  const { data, isLoading, isSuccess } = useReadOrganizationMembers();

  return (
    <div data-testid='organization-members-page'>
      <PageHeader
        title={'All members'}
        subtitle={
          'Manage all members of organization and grant them access to create and edit analytics reports seamlessly'
        }
        actions={
          <Skeleton active={isLoading}>
            <AddMemberModalTriggerButton />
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

export default OrganizationMembersPage;
