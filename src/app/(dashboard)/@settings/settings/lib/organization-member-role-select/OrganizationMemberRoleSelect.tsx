import { OrganizationMember } from '#/packages/api/organization';
import { hasPermission, roles } from '#/packages/permissions';
import { Dropdown, DropdownMenu, IMenuItem } from '#/packages/ui';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';

type Role = OrganizationMember['role'];

const getRoleLabel = (roleKey: Role) => {
  const roleLabelsByKeys: Record<Role, string> = {
    ADMIN: 'Admin',
    USER: 'User',
    GUEST: 'Guest'
  };

  return roleLabelsByKeys[roleKey];
};

const getRoleOptions = (role: Role): IMenuItem<Role>[] => {
  const allOptions = roles.map((role) => ({
    id: role,
    label: getRoleLabel(role)
  }));

  return allOptions.filter((option) => hasPermission(role, option.id));
};

type OrganizationMemberRoleSelectProps = {
  role: Role;
};

export const OrganizationMemberRoleSelect = ({ role }: OrganizationMemberRoleSelectProps) => {
  const { data: currentUser } = useUserQuery();
  const roleLabel = getRoleLabel(role);

  if (!currentUser) {
    return null;
  }

  return (
    <Dropdown
      size='md'
      type='menu'
      color='neutral'
      weight='ghost'
      buttonProps={{
        noBorder: true,
        ['aria-label']: 'Select role'
      }}
      actions={[]}
      label={roleLabel}
      withChevron
      disabled={!hasPermission(currentUser?.user?.role, role)}
    >
      <DropdownMenu items={getRoleOptions(currentUser?.user?.role)} />
    </Dropdown>
  );
};
