'use client';
import { AnimatePresence } from 'framer-motion';
import React from 'react';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { WorkspaceMemberSnippet } from '#/src/app/(dashboard)/@settings/settings/lib/workspace-member-snippet/WorkspaceMemberSnippet';

interface ContentProps {
  data?: WorkspaceMember[];
  isSuccess?: boolean;
  isLoading?: boolean;
}

export const Content: React.FC<ContentProps> = ({
  data: workspaceMembers,
  isSuccess,
  isLoading
}) => {
  return (
    <>
      <div className='flex flex-1 flex-col gap-y-2 overflow-hidden xl:min-w-64'>
        <AnimatePresence initial={false}>
          {isSuccess && workspaceMembers ? (
            [...workspaceMembers]
              .sort((a) => (a.accepted ? 1 : -1))
              .map((member) => (
                <WorkspaceMemberSnippet key={member.memberId || member.inviteId} user={member} />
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
