import { OrganizationMember } from '#/packages/api/organization';
import { Dropdown, DropdownMenu, IMenuItem, pluralize } from '#/packages/ui';

type Workspace = OrganizationMember['workspaces'][number];

const buildWorkspaceItems = (workspaces?: OrganizationMember['workspaces']) =>
  (workspaces ?? []).map(
    (workspace): IMenuItem<Workspace['id']> => ({
      id: workspace.id,
      label: workspace.name
    })
  );

const getWorkspacesLabel = (workspaces?: OrganizationMember['workspaces']) => {
  const count = workspaces?.length;

  if (count === undefined) {
    return 'loading';
  }

  return `${count} ${pluralize(count, 'workspace', 's')}`;
};

type OrganizationMemberWorkspacesProps = {
  workspaces?: OrganizationMember['workspaces'];
};

export const OrganizationMemberWorkspaces = ({ workspaces }: OrganizationMemberWorkspacesProps) => (
  <div className='flex flex-1 items-center min-w-20 lg:min-w-10'>
    <Dropdown
      size='md'
      type='menu'
      color='neutral'
      weight='ghost'
      buttonProps={{
        noBorder: true,
        ['aria-label']: "Member's workspaces"
      }}
      actions={[]}
      label={getWorkspacesLabel(workspaces)}
      withChevron
    >
      <DropdownMenu items={buildWorkspaceItems(workspaces)} />
    </Dropdown>
  </div>
);
