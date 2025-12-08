import { toast } from 'react-toastify';
import {
  OrganizationMember,
  useUpdateOrganizationInviteRole,
  useUpdateOrganizationMemberRole
} from '#/packages/api/organization';
import { Role, hasPermission } from '#/packages/permissions';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';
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
  const { data: currentUser } = useUserQuery();
  const { mutateAsync: updateOrganizationMemberRole } = useUpdateOrganizationMemberRole();
  const { mutateAsync: updateOrganizationInviteRole } = useUpdateOrganizationInviteRole();

  const handleModalClose = () => {
    setActiveActionModal(null);
  };

  const handleRoleChange = async (newRole: Role) => {
    if (!user) return;

    if (user.accepted) {
      try {
        await updateOrganizationMemberRole({
          params: { userId: user.userId },
          payload: { role: newRole }
        });
      } catch (error) {
        toast.error('Failed to update organization member role.');
        console.error('Error updating organization member role:', error);
      }
    } else {
      try {
        await updateOrganizationInviteRole({
          params: { inviteId: user.inviteId },
          payload: { role: newRole }
        });
      } catch (error) {
        toast.error('Failed to update organization invite role.');
        console.error('Error updating organization invite role:', error);
      }
    }
  };

  const isRoleDisabled =
    currentUser && user ? !hasPermission(currentUser.user.role, user.role) : false;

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
        renderRole={() => (
          <OrganizationMemberRoleSelect
            role={user.role}
            onChange={handleRoleChange}
            disabled={isRoleDisabled}
          />
        )}
        isLoading={isLoading}
        data-email={user.email}
        data-invited={!user.accepted}
      />
    </>
  );
};
