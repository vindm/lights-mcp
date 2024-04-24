'use client';
import { FetchUserAttributesOutput, fetchUserAttributes } from 'aws-amplify/auth';
import React, { useEffect, useState } from 'react';
import { Spinner } from '#/packages/ui';
import { AddMemberForm } from '#/src/components/members/AddMemberForm';
import { AddMemberModal } from '#/src/components/members/AddMemberModal';
import { MemberListItem } from '#/src/components/members/MemberListItem';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { useMembersQuery } from '#/src/queries/useMembersQuery';

export function PageContent() {
  const { data, isLoading, isSuccess } = useMembersQuery();
  const [addModal, setAddModal] = useState(false);
  const [userInfo, setUserInfo] = useState<FetchUserAttributesOutput>();

  useEffect(() => {
    fetchUserAttributes().then((value) => setUserInfo(value));
  }, []);

  return (
    <>
      {addModal && <AddMemberModal onClose={() => setAddModal(false)} />}
      <div className='flex flex-1 flex-col gap-y-2 overflow-hidden sm:min-w-[640px]'>
        {isSuccess ? (
          data.map((it, index) => (
            <MemberListItem
              index={index}
              key={it.memberId || it.inviteId}
              userInfo={userInfo}
              user={it}
            />
          ))
        ) : isLoading ? (
          <>
            <MemberListItem isLoading />
            <MemberListItem isLoading />
          </>
        ) : null}
      </div>
    </>
  );
}
