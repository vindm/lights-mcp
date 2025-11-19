import React from 'react';
import { Header } from 'react-aria-components';
import { toast } from 'react-toastify';
import {
  OrganizationMember,
  useUpdateOrganizationInviteRole,
  useUpdateOrganizationMemberRole
} from '#/packages/api/organization';
import { Role, hasPermission, roles } from '#/packages/permissions';
import { Dropdown, DropdownMenu, IMenuItemsGroup, MenuProps } from '#/packages/ui';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';

const getRoleLabel = (roleKey: Role) => {
  const roleLabelsByKeys: Record<Role, string> = {
    ADMIN: 'Admin',
    USER: 'User',
    GUEST: 'Guest'
  };

  return roleLabelsByKeys[roleKey];
};

const getRoleOptions = (role: Role): IMenuItemsGroup => {
  const descriptionByRole: Record<Role, string> = {
    ADMIN: 'Manages all aspects: organization, workspaces, subscription, and members',
    USER: 'Manages and edits content within a workspace, and can invite other members',
    GUEST: 'Only view content within a workspace and cannot invite members'
  };

  const allOptions = roles.map((role) => ({
    id: role,
    label: getRoleLabel(role),
    description: descriptionByRole[role]
  }));

  const allowedOptions = allOptions.filter((option) => hasPermission(role, option.id));

  return {
    header: 'Select role',
    items: allowedOptions
  };
};

type OrganizationMemberRoleSelectProps = {
  member: OrganizationMember;
};

export const OrganizationMemberRoleSelect = ({ member }: OrganizationMemberRoleSelectProps) => {
  const { data: currentUser } = useUserQuery();
  const { mutateAsync: updateOrganizationMemberRole } = useUpdateOrganizationMemberRole();
  const { mutateAsync: updateOrganizationInviteRole } = useUpdateOrganizationInviteRole();

  if (!currentUser) {
    return null;
  }

  const roleLabel = getRoleLabel(member.role);

  const handleRoleSelect: MenuProps['onAction'] = async (key) => {
    if (member.accepted) {
      try {
        await updateOrganizationMemberRole({
          params: { userId: member.userId },
          payload: { role: key as Role }
        });
      } catch (error) {
        toast.error('Failed to update organization member role.');
        console.error('Error updating organization member role:', error);
      }
    } else {
      try {
        await updateOrganizationInviteRole({
          params: { inviteId: member.inviteId },
          payload: { role: key as Role }
        });
      } catch (error) {
        toast.error('Failed to update organization invite role.');
        console.error('Error updating organization invite role:', error);
      }
    }
  };

  if (!currentUser) {
    return null;
  }

  return (
    <Dropdown
      size='md'
      type='menu'
      color='neutral'
      weight='ghost'
      buttonClassName='min-w-[6rem]'
      buttonProps={{
        noBorder: true,
        ['aria-label']: 'Select role'
      }}
      actions={[]}
      label={roleLabel}
      withChevron
      disabled={!hasPermission(currentUser?.user?.role, member.role)}
    >
      <DropdownMenu
        onAction={handleRoleSelect}
        className='w-[17rem] max-w-[17rem]'
        groups={[getRoleOptions(currentUser?.user?.role)]}
        MenuSectionHeaderComponent={({ group }) => (
          <Header className='px-2 pt-3 pb-2 text-sm font-semibold text-gray-500'>{group}</Header>
        )}
      />
    </Dropdown>
  );
};
