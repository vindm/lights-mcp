'use client';
import { AnimatePresence } from 'framer-motion';
import React from 'react';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { MemberSnippet } from '#/packages/workspace-member/components/MemberSnippet';

interface ContentProps {
  data?: WorkspaceMember[];
  isSuccess?: boolean;
  isLoading?: boolean;
}

export const Content: React.FC<ContentProps> = ({ data, isSuccess, isLoading }) => {
  const { data: userInfo } = useUserQuery();

  return (
    <>
      <div className='flex flex-1 flex-col gap-y-2 overflow-hidden xl:min-w-64'>
        <AnimatePresence initial={false}>
          {isSuccess && data ? (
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
};
