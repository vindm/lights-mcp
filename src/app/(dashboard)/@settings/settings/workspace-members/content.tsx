'use client';
import { AnimatePresence } from 'framer-motion';
import React from 'react';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { WorkspaceMemberSnippet } from '#/packages/workspace-member/components/WorkspaceMemberSnippet';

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
                <WorkspaceMemberSnippet
                  index={index}
                  key={it.memberId || it.inviteId}
                  userInfo={userInfo}
                  user={it}
                />
              ))
          ) : isLoading ? (
            <>
              <WorkspaceMemberSnippet isLoading />
              <WorkspaceMemberSnippet isLoading />
              <WorkspaceMemberSnippet isLoading />
            </>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  );
};
