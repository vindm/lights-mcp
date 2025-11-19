'use client';
import { AnimatePresence } from 'framer-motion';
import React from 'react';
import { UseReadOrganizationMembersResponse } from '#/packages/api/organization';
import { OrganizationMemberSnippet } from '../lib/organization-member-snippet';

interface ContentProps {
  data?: UseReadOrganizationMembersResponse;
  isSuccess?: boolean;
  isLoading?: boolean;
}

export const Content: React.FC<ContentProps> = ({
  data: organizationMembers,
  isSuccess,
  isLoading
}) => {
  return (
    <>
      <div className='flex flex-1 flex-col gap-y-2 overflow-hidden xl:min-w-64'>
        <AnimatePresence initial={false}>
          {isSuccess && organizationMembers ? (
            [...organizationMembers]
              .sort((a) => (a.accepted ? 1 : -1))
              .map((member) => (
                <OrganizationMemberSnippet
                  key={member.accepted ? member.memberId : member.inviteId}
                  user={member}
                />
              ))
          ) : isLoading ? (
            <>
              <OrganizationMemberSnippet isLoading />
              <OrganizationMemberSnippet isLoading />
              <OrganizationMemberSnippet isLoading />
            </>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  );
};
