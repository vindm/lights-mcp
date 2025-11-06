'use client';
import React from 'react';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { PageContent } from './content';

export const dynamic = 'force-dynamic';

function OrganizationMembersPage() {
  return (
    <div data-testid='organization-members-page'>
      <PageHeader
        title={'All members'}
        subtitle={'[Members of the organization]'}
        disableToggleSidebar
      />

      <PageContent />
    </div>
  );
}

export default OrganizationMembersPage;
