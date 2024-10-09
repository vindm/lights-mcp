'use client';
import { AnimatePresence, LayoutGroup } from 'framer-motion';
import React from 'react';
import { MemberSnippet } from '#/packages/workspace-member/components/MemberSnippet';
import { useMembersQuery } from '#/packages/workspace-member/queries/useMembersQuery';
import { useUserQuery } from '#/src/queries/useUserQuery';

export function Content() {
  const { data, isLoading, isSuccess } = useMembersQuery();
  const { data: userInfo } = useUserQuery();

  return (
    <>
      <div className='flex flex-1 flex-col gap-y-2 overflow-hidden sm:min-w-[640px]'>
        <AnimatePresence initial={false}>
          {isSuccess ? (
            [...data]
              .sort((a) => (a.accepted ? 1 : -1))
              .map((it, index) => (
                <MemberSnippet
                  index={index}
                  key={it.memberId || it.inviteId}
                  userInfo={userInfo}
                  user={it}
                />
              ))
          ) : isLoading ? (
            <>
              <MemberSnippet isLoading />
              <MemberSnippet isLoading />
              <MemberSnippet isLoading />
            </>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  );
}
