import React from 'react';
import { AddMemberForm } from '#/src/components/members/AddMemberForm';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { PageContent } from './content';

export const dynamic = 'force-dynamic';

async function MembersPage() {
  return (
    <div>
      <PageHeader
        title={'Members'}
        subtitle={
          'Manage members and grant them access to create and edit analytics reports seamlessly'
        }
      />

      <div
        className={'flex min-w-full gap-4 items-start justify-start flex-wrap-reverse lg:flex-wrap'}
      >
        <PageContent />
        <div
          className={
            'flex flex-col bg-primary-1 p-4 rounded gap-y-4 w-full sm:w-auto sm:min-w-[350px]'
          }
        >
          <h3 className={'text-md font-medium'}>Invite co-workers to the team</h3>
          <p className='font-normal text-xs mr-2'>
            Collaborate with your team members and build reports together
          </p>
          <AddMemberForm />
        </div>
      </div>
    </div>
  );
}

export default MembersPage;
