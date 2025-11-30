import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, waitFor, within } from '@storybook/test';
import { HttpResponse, http } from 'msw';
import React from 'react';
import { OrganizationMember } from '#/packages/api/organization/api-organization-member';
import { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { WorkspaceInvite } from '#/packages/workspace/types/WorkspaceInvite';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { UserProvider } from '#/src/libs/session/user/UserProvider';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { mockWorkspaceData } from '#/src/utils/test-utils/mocks/mockWorkspaceData';
import { SettingsSidebarMenu } from './settings-sidebar-menu';

const WORKSPACE_ID = 'test-workspace-id';
const USER_ID = 'user-1';
const FROM_URL = '/dashboard';
const ORGANIZATION_ID = 'org-1';
const SUPERSIDE_ORGANIZATION_ID = '99f61528-4495-483a-b93f-a79b8896961b';

const createWorkspaceHandler = (workspace: Record<string, unknown>) =>
  http.get(`*/workspace/${WORKSPACE_ID}`, () => {
    return HttpResponse.json({ ...mockWorkspaceData, ...workspace, id: WORKSPACE_ID });
  });

const createUserHandler = (role: IUserInfo['user']['role']) =>
  http.get('*/user/me', () => {
    return HttpResponse.json<IUserInfo>({
      user: {
        id: USER_ID,
        email: 'test@example.com',
        firstName: 'firstname',
        lastName: 'lastname',
        role,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        lastLogin: Date.now()
      }
    });
  });

const createWorkspaceMembersHandler = (members: Partial<WorkspaceMember>[]) =>
  http.get(`*/workspace/${WORKSPACE_ID}/member`, () => {
    return HttpResponse.json<Partial<WorkspaceMember>[]>(members);
  });

const createOrganizationMembersHandler = (
  members: Partial<OrganizationMember>[],
  organizationId: string = ORGANIZATION_ID
) =>
  http.get(`*/organizations/${organizationId}/members`, () => {
    return HttpResponse.json<Partial<OrganizationMember>[]>(members);
  });

const createPendingWorkspacesHandler = (workspaces: Partial<WorkspaceInvite>[]) =>
  http.get('*/invite/pending', () => {
    return HttpResponse.json<Partial<WorkspaceInvite>[]>(workspaces);
  });

const StoryWrapper = ({
  children,
  organizationId = ORGANIZATION_ID
}: {
  children: React.ReactNode;
  organizationId?: string;
}) => (
  <UserProvider userId={USER_ID}>
    <WorkspaceProvider workspaceId={WORKSPACE_ID} organizationId={organizationId}>
      <div className='w-64 h-screen bg-white border-r'>{children}</div>
    </WorkspaceProvider>
  </UserProvider>
);

const meta = {
  title: 'Settings/SettingsSidebarMenu',
  component: SettingsSidebarMenu,
  decorators: [(Story) => <StoryWrapper>{<Story />}</StoryWrapper>],
  parameters: {
    layout: 'fullscreen',
    nextjs: {
      navigation: {
        query: { from: FROM_URL }
      }
    }
  }
} satisfies Meta<typeof SettingsSidebarMenu>;

export default meta;

type Story = StoryObj<typeof meta>;

export const NoOrganization: Story = {
  parameters: {
    msw: {
      handlers: [
        createWorkspaceHandler({ organizationId: undefined, adsAccount: [] }),
        createUserHandler('ADMIN'),
        createWorkspaceMembersHandler([]),
        createPendingWorkspacesHandler([])
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByRole('heading', { name: 'Workspace' })).toBeInTheDocument();
    });

    expect(canvas.getByRole('link', { name: /Members/ })).toBeInTheDocument();
    expect(canvas.getByRole('link', { name: /Data sources/ })).toBeInTheDocument();
    expect(canvas.getByRole('link', { name: 'Custom breakdowns' })).toBeInTheDocument();

    expect(canvas.getByRole('heading', { name: 'Account' })).toBeInTheDocument();
    expect(canvas.getByRole('link', { name: 'Profile' })).toBeInTheDocument();
    expect(canvas.getByRole('link', { name: /Workspaces/ })).toBeInTheDocument();

    expect(canvas.queryByRole('heading', { name: 'Organization' })).not.toBeInTheDocument();
    expect(canvas.queryByRole('link', { name: 'All members' })).not.toBeInTheDocument();
  }
};

export const AdminWithOrganization: Story = {
  parameters: {
    msw: {
      handlers: [
        createWorkspaceHandler({ organizationId: ORGANIZATION_ID }),
        createUserHandler('ADMIN'),
        createWorkspaceMembersHandler([]),
        createOrganizationMembersHandler([]),
        createPendingWorkspacesHandler([])
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByRole('heading', { name: 'Workspace' })).toBeInTheDocument();
    });

    expect(canvas.getByRole('link', { name: 'Members' })).toBeInTheDocument();
    expect(canvas.getByRole('link', { name: 'Data sources' })).toBeInTheDocument();
    expect(canvas.getByRole('link', { name: 'Custom breakdowns' })).toBeInTheDocument();

    await waitFor(() => {
      // unsure to why, but specifically this assertions requires its own waitFor
      expect(canvas.getByRole('heading', { name: 'Organization' })).toBeInTheDocument();
    });
    expect(canvas.getByRole('link', { name: 'All members' })).toBeInTheDocument();
    expect(canvas.getByRole('link', { name: /^Workspaces$/ })).toBeInTheDocument();
    expect(canvas.queryByRole('link', { name: 'Workspaces (new)' })).not.toBeInTheDocument();

    expect(canvas.getByRole('heading', { name: 'Account' })).toBeInTheDocument();
    expect(canvas.getByRole('link', { name: 'My profile' })).toBeInTheDocument();
  }
};

export const UserWithOrganization: Story = {
  parameters: {
    msw: {
      handlers: [
        createWorkspaceHandler({ organizationId: ORGANIZATION_ID }),
        createUserHandler('USER'),
        createWorkspaceMembersHandler([]),
        createOrganizationMembersHandler([]),
        createPendingWorkspacesHandler([])
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByRole('heading', { name: 'Workspace' })).toBeInTheDocument();
    });

    expect(canvas.getByRole('link', { name: 'Members' })).toBeInTheDocument();
    expect(canvas.getByRole('link', { name: 'Data sources' })).toBeInTheDocument();
    expect(canvas.getByRole('link', { name: 'Custom breakdowns' })).toBeInTheDocument();

    expect(canvas.queryByRole('heading', { name: 'Organization' })).not.toBeInTheDocument();

    expect(canvas.queryByRole('link', { name: 'All members' })).not.toBeInTheDocument();

    expect(canvas.getByRole('heading', { name: 'Account' })).toBeInTheDocument();
    await waitFor(() => {
      // unsure to why, but specifically this assertions requires its own waitFor
      expect(canvas.getByRole('link', { name: 'My workspaces' })).toBeInTheDocument(); // Note: "My workspaces" not "Workspaces"
    });
    expect(canvas.getByRole('link', { name: 'My profile' })).toBeInTheDocument();
  }
};

export const GuestWithOrganization: Story = {
  parameters: {
    msw: {
      handlers: [
        createWorkspaceHandler({ organizationId: ORGANIZATION_ID }),
        createUserHandler('GUEST'),
        createWorkspaceMembersHandler([]),
        createOrganizationMembersHandler([]),
        createPendingWorkspacesHandler([])
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByRole('link', { name: /My workspaces/ })).toBeInTheDocument();
    });

    expect(canvas.getByRole('heading', { name: 'Account' })).toBeInTheDocument();
    expect(canvas.queryByRole('heading', { name: 'Organization' })).not.toBeInTheDocument();

    expect(canvas.getByRole('link', { name: /My workspaces/ })).toBeInTheDocument();
    expect(canvas.getByRole('link', { name: 'My profile' })).toBeInTheDocument();
  }
};

export const NoBadges: Story = {
  parameters: {
    msw: {
      handlers: [
        createWorkspaceHandler({ organizationId: ORGANIZATION_ID }),
        createUserHandler('ADMIN'),
        createWorkspaceMembersHandler([]),
        createOrganizationMembersHandler([]),
        createPendingWorkspacesHandler([])
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByRole('link', { name: /Members/ })).toBeInTheDocument();
    });

    expect(canvas.getByRole('link', { name: /Data sources/ })).toBeInTheDocument();
    expect(canvas.getByRole('link', { name: /Workspaces/ })).toBeInTheDocument();

    expect(canvas.queryByText('1')).not.toBeInTheDocument();
    expect(canvas.queryByText('2')).not.toBeInTheDocument();
  }
};

export const NavigationURLs: Story = {
  parameters: {
    msw: {
      handlers: [
        createWorkspaceHandler({ organizationId: ORGANIZATION_ID }),
        createUserHandler('ADMIN'),
        createWorkspaceMembersHandler([]),
        createOrganizationMembersHandler([]),
        createPendingWorkspacesHandler([])
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByRole('link', { name: 'All members' })).toBeInTheDocument();
    });

    const membersLink = canvas.getByRole('link', { name: /Members/ });
    expect(membersLink).toHaveAttribute('href', `/settings/workspace-members?from=${FROM_URL}`);

    const dataSourcesLink = canvas.getByRole('link', { name: /Data sources/ });
    expect(dataSourcesLink).toHaveAttribute('href', `/settings/datasources?from=${FROM_URL}`);

    const customBreakdownsLink = canvas.getByRole('link', { name: 'Custom breakdowns' });
    expect(customBreakdownsLink).toHaveAttribute(
      'href',
      `/settings/custom-dimensions?from=${FROM_URL}`
    );

    const allMembersLink = canvas.getByRole('link', { name: 'All members' });
    expect(allMembersLink).toHaveAttribute(
      'href',
      `/settings/organization-members?from=${FROM_URL}`
    );

    const workspacesLink = canvas.getByRole('link', { name: /^Workspaces$/ });
    expect(workspacesLink).toHaveAttribute('href', `/settings/workspaces?from=${FROM_URL}`);

    expect(canvas.queryByRole('link', { name: 'Workspaces (new)' })).not.toBeInTheDocument();

    const myProfileLink = canvas.getByRole('link', { name: 'My profile' });
    expect(myProfileLink).toHaveAttribute('href', `/settings/profile?from=${FROM_URL}`);
  }
};

export const MultipleBadges: Story = {
  parameters: {
    msw: {
      handlers: [
        createWorkspaceHandler({
          organizationId: ORGANIZATION_ID,
          adsAccount: [
            { id: 'acc-1', expiredSession: true },
            { id: 'acc-2', expiredSession: true },
            { id: 'acc-3', expiredSession: true }
          ]
        }),
        createUserHandler('ADMIN'),
        createWorkspaceMembersHandler([
          { userId: USER_ID, role: 'ADMIN', accepted: true },
          { role: 'USER', inviteId: 'i1', accepted: false },
          { role: 'USER', inviteId: 'i2', accepted: false }
        ]),
        createOrganizationMembersHandler([
          {
            inviteId: 'org-invite-1',
            accepted: false,
            email: 'invite1@test.com',
            role: 'USER',
            workspaces: []
          },
          {
            inviteId: 'org-invite-2',
            accepted: false,
            email: 'invite2@test.com',
            role: 'USER',
            workspaces: []
          }
        ]),
        createPendingWorkspacesHandler([
          { id: 'p1' },
          { id: 'p2' },
          { id: 'p3' },
          { id: 'p4' },
          { id: 'p5' }
        ])
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const membersLink = await waitFor(() => {
      const link = canvas.getByRole('link', { name: /Members/ });
      const linkContent = within(link);
      linkContent.getByText('2');
      return link;
    });

    expect(membersLink).toBeInTheDocument();
    const membersLinkContent = within(membersLink);
    expect(membersLinkContent.getByText('2')).toBeInTheDocument();

    const dataSourcesLink = canvas.getByRole('link', { name: /Data sources/ });
    expect(dataSourcesLink).toBeInTheDocument();
    const dataSourcesLinkContent = within(dataSourcesLink);
    expect(dataSourcesLinkContent.getByText('3')).toBeInTheDocument();

    const allMembersLink = canvas.getByRole('link', { name: /All members/ });
    expect(allMembersLink).toBeInTheDocument();
    const allMembersLinkContent = within(allMembersLink);
    await waitFor(() => {
      expect(allMembersLinkContent.getByText('2')).toBeInTheDocument();
    });

    const workspacesLink = canvas.getByText(/^Workspaces$/).closest('a');
    expect(workspacesLink).toBeInTheDocument();
    const workspacesLinkContent = within(workspacesLink as HTMLElement);
    expect(workspacesLinkContent.getByText('5')).toBeInTheDocument();

    expect(canvas.queryByText('Workspaces (new)')).not.toBeInTheDocument();
  }
};

export const AdminWithSupersideOrganization: Story = {
  decorators: [
    (Story) => <StoryWrapper organizationId={SUPERSIDE_ORGANIZATION_ID}>{<Story />}</StoryWrapper>
  ],
  parameters: {
    msw: {
      handlers: [
        createWorkspaceHandler({ organizationId: SUPERSIDE_ORGANIZATION_ID }),
        createUserHandler('ADMIN'),
        createWorkspaceMembersHandler([]),
        createOrganizationMembersHandler([], SUPERSIDE_ORGANIZATION_ID),
        createPendingWorkspacesHandler([])
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByRole('heading', { name: 'Workspace' })).toBeInTheDocument();
    });

    expect(canvas.getByRole('link', { name: 'Members' })).toBeInTheDocument();
    expect(canvas.getByRole('link', { name: 'Data sources' })).toBeInTheDocument();
    expect(canvas.getByRole('link', { name: 'Custom breakdowns' })).toBeInTheDocument();

    await waitFor(() => {
      // unsure to why, but specifically this assertions requires its own waitFor
      expect(canvas.getByRole('heading', { name: 'Organization' })).toBeInTheDocument();
    });
    expect(canvas.getByRole('link', { name: 'All members' })).toBeInTheDocument();
    expect(canvas.getByRole('link', { name: /^Workspaces$/ })).toBeInTheDocument();
    expect(canvas.getByRole('link', { name: 'Workspaces (new)' })).toBeInTheDocument();

    expect(canvas.getByRole('heading', { name: 'Account' })).toBeInTheDocument();
    expect(canvas.getByRole('link', { name: 'My profile' })).toBeInTheDocument();
  }
};
