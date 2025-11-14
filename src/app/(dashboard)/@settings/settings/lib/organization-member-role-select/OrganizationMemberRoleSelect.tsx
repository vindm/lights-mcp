import { OrganizationMember } from '#/packages/api/organization';
import { Dropdown, DropdownMenu, IMenuItem } from '#/packages/ui';

type Role = OrganizationMember['role'];

const getRoleLabel = (roleKey: Role) => {
  const roleLabelsByKeys: Record<Role, string> = {
    ADMIN: 'Admin',
    USER: 'User',
    GUEST: 'Guest'
  };

  return roleLabelsByKeys[roleKey];
};

const roleOptions: IMenuItem<Role>[] = [
  {
    id: 'ADMIN',
    label: 'Admin'
  },
  {
    id: 'USER',
    label: 'User'
  },
  {
    id: 'GUEST',
    label: 'Guest'
  }
];

type OrganizationMemberRoleSelectProps = {
  role: Role;
};

export const OrganizationMemberRoleSelect = ({ role }: OrganizationMemberRoleSelectProps) => {
  const roleLabel = getRoleLabel(role);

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
    >
      <DropdownMenu items={roleOptions} />
    </Dropdown>
  );
};
