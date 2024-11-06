import React from 'react';
import { AddMemberForm } from '#/packages/workspace-member/components/AddMemberForm';
import { AddMemberModalTriggerButton } from '#/src/app/settings/members/AddMemberModalTriggerButton';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { Content } from './content';

export const dynamic = 'force-dynamic';

function MembersPage() {
  return (
    <div>
      <PageHeader
        title={'Members'}
        subtitle={
          'Manage members and grant them access to create and edit analytics reports seamlessly'
        }
        actions={AddMemberModalTriggerButton}
      />

      <div className={'flex min-w-full gap-x-8 gap-y-8 xl:items-start max-xl:flex-col'}>
        <Content />
        <aside
          className={
            'flex flex-col bg-primary-100 p-4 rounded gap-y-4 w-full sm:w-auto sm:min-w-[280px]'
          }
        >
          <h3 className={'text-md font-medium'}>Invite co-workers to the team</h3>
          <p className='font-normal text-xs mr-2'>
            Collaborate with your team members and build reports together
          </p>
          <AddMemberForm />
        </aside>
      </div>
    </div>
  );
}

export default MembersPage;
