import React from 'react';
import { OrganizationMember } from '#/packages/api/organization';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';
import { MemberSnippetBase } from '../member-snippet-base/MemberSnippetBase';
import { OrganizationMemberRoleSelect } from '../organization-member-role-select';
import { OrganizationMemberWorkspaces } from '../organization-member-workspaces';

export type OrganizationMemberSnippetProps = {
  user?: OrganizationMember;
  isLoading?: boolean;
};

export const OrganizationMemberSnippet = ({
  user,
  isLoading = false
}: OrganizationMemberSnippetProps) => {
  const { data: currentUser } = useUserQuery();

  if (isLoading) {
    return <MemberSnippetBase isLoading />;
  }

  if (!user) {
    return null;
  }

  return (
    <MemberSnippetBase
      user={user}
      renderWorkspaces={() => <OrganizationMemberWorkspaces workspaces={user.workspaces} />}
      renderRole={() => <OrganizationMemberRoleSelect role={user.role} />}
      currentUserId={currentUser?.user?.id}
      isLoading={isLoading}
      data-email={user.email}
      data-active={currentUser?.user?.id === user.userId}
      data-invited={Boolean(user?.inviteId && !user.accepted)}
    />
  );
};
