import React from 'react';
import { Header } from 'react-aria-components';
import { Role, hasPermission, roles } from '#/packages/permissions';
import {
  Dropdown,
  DropdownButtonProps,
  DropdownMenu,
  IMenuItemsGroup,
  MenuProps
} from '#/packages/ui';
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
  role: Role;
  onChange: (role: Role) => void;
  disabled?: boolean;
  buttonProps?: Partial<DropdownButtonProps>;
};

export const OrganizationMemberRoleSelect = ({
  role,
  onChange,
  disabled = false,
  buttonProps
}: OrganizationMemberRoleSelectProps) => {
  const { data: currentUser } = useUserQuery();

  if (!currentUser) {
    return null;
  }

  const roleLabel = getRoleLabel(role);
  const currentUserRole = currentUser.user.role;

  const handleRoleSelect: MenuProps['onAction'] = (key) => {
    onChange(key as Role);
  };

  return (
    <Dropdown
      size='md'
      type='menu'
      color='neutral'
      weight='ghost'
      buttonClassName='min-w-[6rem]'
      buttonProps={{
        noBorder: true,
        ['aria-label']: 'Select role',
        ...buttonProps
      }}
      label={roleLabel}
      withChevron
      disabled={disabled}
    >
      <DropdownMenu
        onAction={handleRoleSelect}
        className='w-[17rem] max-w-[17rem]'
        groups={[getRoleOptions(currentUserRole)]}
        MenuSectionHeaderComponent={({ group }) => (
          <Header className='px-2 pt-3 pb-2 text-sm font-semibold text-gray-500'>{group}</Header>
        )}
      />
    </Dropdown>
  );
};
