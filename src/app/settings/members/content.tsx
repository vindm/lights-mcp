'use client';
import React from 'react';
import { MemberListItem } from '#/src/components/members/MemberListItem';
import { useMembersQuery } from '#/src/queries/useMembersQuery';
import { useUserQuery } from '#/src/queries/useUserQuery';

export function Content() {
  const { data, isLoading, isSuccess } = useMembersQuery();
  const { data: userInfo } = useUserQuery();

  return (
    <>
      <div className='flex flex-1 flex-col gap-y-2 overflow-hidden sm:min-w-[640px]'>
        {isSuccess ? (
          [...data]
            .sort((a) => (a.accepted ? 1 : -1))
            .map((it, index) => (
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
            <MemberListItem isLoading />
          </>
        ) : null}
      </div>
    </>
  );
}
