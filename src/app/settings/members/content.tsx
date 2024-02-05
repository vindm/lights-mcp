'use client';
import React, { useEffect, useState } from 'react';
import { fetchUserAttributes, FetchUserAttributesOutput } from 'aws-amplify/auth';
import { Spinner } from '#/packages/ui';
import { useMembersQuery } from '#/src/queries/useMembersQuery';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { AddMemberModal } from '#/src/components/members/AddMemberModal';
import { AddMemberForm } from '#/src/components/members/AddMemberForm';
import { MemberListItem } from '#/src/components/members/MemberListItem';

export function PageContent() {
  const { data, isLoading, isSuccess } = useMembersQuery();
  const [addModal, setAddModal] = useState(false);
  const [userInfo, setUserInfo] = useState<FetchUserAttributesOutput>();

  useEffect(() => {
    fetchUserAttributes().then((value) => setUserInfo(value));
  }, []);

  return (
    <div>
      <PageHeader
        title={'Members'}
        subtitle={
          'Manage members and grant them access to create and edit analytics reports seamlessly'
        }
        // actions={
        //   <Button size='md' color='secondary' onClick={() => setAddModal(true)}>
        //     Add member
        //   </Button>
        // }
      />

      {addModal && <AddMemberModal onClose={() => setAddModal(false)} />}

      <div className={'flex min-w-full gap-4 items-start flex-wrap'}>
        {isLoading && <Spinner />}
        {isSuccess && (
          <div className='flex flex-1 flex-col gap-y-2 sm:overflow-hidden sm:min-w-[640px]'>
            {data.map((it) => (
              <MemberListItem key={it.memberId || it.inviteId} userInfo={userInfo} user={it} />
            ))}
          </div>
        )}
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
