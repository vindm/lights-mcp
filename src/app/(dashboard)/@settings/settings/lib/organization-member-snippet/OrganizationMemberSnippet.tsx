import { OrganizationMember } from '#/packages/api/organization';
import { MemberSnippetBase } from '../member-snippet-base/MemberSnippetBase';
import { OrganizationMemberRoleSelect } from '../organization-member-role-select';
import { OrganizationMemberWorkspaces } from '../organization-member-workspaces';
import { RemoveOrganizationMemberModal } from '../remove-organization-member-modal';
import { RevokeOrganizationInviteModal } from '../revoke-organization-invite-modal';
import { useOrganizationMemberActions } from './useOrganizationMemberActions';

export type OrganizationMemberSnippetProps = {
  user?: OrganizationMember;
  isLoading?: boolean;
};

export const OrganizationMemberSnippet = ({
  user,
  isLoading = false
}: OrganizationMemberSnippetProps) => {
  const { actions, activeActionModal, setActiveActionModal } = useOrganizationMemberActions({
    user
  });

  const handleModalClose = () => {
    setActiveActionModal(null);
  };

  if (isLoading) {
    return <MemberSnippetBase isLoading />;
  }

  if (!user) {
    return null;
  }

  return (
    <>
      {user.accepted && (
        <RemoveOrganizationMemberModal
          isOpen={activeActionModal === 'remove-member'}
          member={user}
          onClose={handleModalClose}
        />
      )}

      {!user.accepted && (
        <RevokeOrganizationInviteModal
          isOpen={activeActionModal === 'revoke-invite'}
          member={user}
          onClose={handleModalClose}
        />
      )}

      <MemberSnippetBase
        user={user}
        actions={{
          label: 'Toggle organization member actions',
          items: actions
        }}
        renderWorkspaces={() => <OrganizationMemberWorkspaces workspaces={user.workspaces} />}
        renderRole={() => <OrganizationMemberRoleSelect role={user.role} />}
        isLoading={isLoading}
        data-email={user.email}
        data-invited={!user.accepted}
      />
    </>
  );
};
