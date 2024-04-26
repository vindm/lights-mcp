'use client';
import { AuthUserAttributes } from '@aws-amplify/auth/src/types';
import { useMutation, useQuery } from '@tanstack/react-query';
import {
  UserAttributeKey,
  fetchUserAttributes,
  updateUserAttribute,
  updateUserAttributes
} from 'aws-amplify/auth';
import React from 'react';
import { MemberListItem } from '#/src/components/members/MemberListItem';
import { useMembersQuery } from '#/src/queries/useMembersQuery';

export const useUserQuery = () =>
  useQuery({
    queryKey: ['current-user'],
    queryFn: () => fetchUserAttributes()
  });
export const useUpdateUserMutation = () =>
  useMutation({
    mutationKey: ['current-user'],
    mutationFn: async (uuserInfo: AuthUserAttributes<UserAttributeKey>) => {
      console.log('submit', uuserInfo);

      const res = await updateUserAttributes({
        userAttributes: uuserInfo
      });

      console.log(res);

      return res;
    }
  });

export function Content() {
  const { data, isLoading, isSuccess } = useMembersQuery();
  const { data: userInfo } = useUserQuery();

  return (
    <>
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
