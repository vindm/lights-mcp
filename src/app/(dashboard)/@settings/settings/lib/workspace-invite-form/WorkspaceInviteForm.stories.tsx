import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor } from '@storybook/test';
import { HttpResponse, http } from 'msw';
import React from 'react';
import { fn, within } from 'storybook/test';
import {
  InviteOrganizationMemberResponse,
  OrganizationMember,
  UseInviteOrganizationMembersQueryArgs
} from '#/packages/api/organization';
import type { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { WorkspaceInviteForm } from './WorkspaceInviteForm';
import WorkspaceMembersPage from '../../workspace-members/page';

const ORGANIZATION_ID = 'organization-1';
const WORKSPACE_ID = 'workspace-1';

const mockOrganizationMembers: OrganizationMember[] = [
  {
    accepted: true,
    email: 'john.doe@example.com',
    role: 'USER',
    userId: 'user-1',
    memberId: 'member-1',
    firstName: 'John',
    lastName: 'Doe',
    profilePictureUrl: '',
    workspaces: []
  },
  {
    accepted: true,
    email: 'jane.smith@example.com',
    role: 'ADMIN',
    userId: 'user-2',
    memberId: 'member-2',
    firstName: 'Jane',
    lastName: 'Smith',
    profilePictureUrl: '',
    workspaces: []
  }
];

const mockWorkspaceMembers: WorkspaceMember[] = [
  {
    accepted: true,
    email: 'existing.workspace.member@example.com',
    role: 'USER',
    userId: 'user-5',
    memberId: 'member-5',
    firstName: 'Existing',
    lastName: 'Member',
    profilePictureUrl: ''
  }
];

const createUserHandlerWithRole = (role: IUserInfo['user']['role']) =>
  http.get('*/user/me', () =>
    HttpResponse.json<IUserInfo>({
      user: {
        id: 'current-user-id',
        email: 'current.user@example.com',
        firstName: 'Current',
        lastName: 'User',
        role,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        lastLogin: Date.now()
      }
    })
  );

const createOrganizationMembersHandler = (members: OrganizationMember[]) =>
  http.get('*/organizations/:organizationId/members', () => {
    const result = [...members];
    optimisticOrganizationInvites.forEach((invite) => {
      result.push({
        accepted: false,
        email: invite.email,
        role: invite.role as OrganizationMember['role'],
        workspaces: invite.workspaceIds.map((id) => ({ id, name: '' })),
        inviteId: invite.inviteId
      });
    });
    return HttpResponse.json(result);
  });

const createWorkspaceMembersHandler = (members: WorkspaceMember[]) =>
  http.get('*/workspace/:workspaceId/member', () => {
    const result = [...members];
    // Add optimistic invites - check map on every request
    // This ensures that after the mutation succeeds and React Query ref-etches,
    // the invite is included in the response
    optimisticWorkspaceInvites.forEach((invite) => {
      result.push({
        accepted: false,
        email: invite.email,
        role: invite.role as WorkspaceMember['role'],
        inviteId: invite.inviteId
      });
    });
    return HttpResponse.json(result);
  });

const createSuccessfulInviteHandler = (invites: InviteOrganizationMemberResponse['invites']) => {
  const response: InviteOrganizationMemberResponse = {
    invites,
    summary: {
      totalInvites: invites.length,
      emailsSent: invites.filter((invite) => invite.isEmailSent).length,
      emailsFailed: invites.filter((invite) => invite.error).length
    }
  };
  return http.post('*/organizations/:organizationId/invites', async ({ request }) => {
    const invites = (await request.json()) as UseInviteOrganizationMembersQueryArgs['payload'];

    // Add invites to optimistic tracking maps BEFORE returning response
    // This ensures the map is populated when React Query re-fetches
    invites.forEach((invite) => {
      const inviteId = `invite-${invite.email}-${Date.now()}`;
      optimisticOrganizationInvites.set(invite.email, {
        email: invite.email,
        role: invite.role,
        workspaceIds: invite.workspaceIds,
        inviteId
      });

      if (invite.workspaceIds.includes(WORKSPACE_ID)) {
        optimisticWorkspaceInvites.set(invite.email, {
          email: invite.email,
          role: invite.role,
          inviteId
        });
      }
    });

    return HttpResponse.json(response);
  });
};

const createErrorInviteHandler = () =>
  http.post('*/organizations/:organizationId/invites', () =>
    HttpResponse.json({ error: 'Internal server error' }, { status: 500 })
  );

const onSuccessMock = fn();
const onCloseMock = fn();

// Track optimistic invites for workspace members
const optimisticWorkspaceInvites = new Map<
  string,
  { email: string; role: string; inviteId: string }
>();
// Track optimistic invites for organization members
const optimisticOrganizationInvites = new Map<
  string,
  { email: string; role: string; workspaceIds: string[]; inviteId: string }
>();

const meta = {
  title: 'Settings/WorkspaceInviteForm',
  component: WorkspaceInviteForm,
  decorators: [
    (Story) => (
      <WorkspaceProvider workspaceId={WORKSPACE_ID} organizationId={ORGANIZATION_ID}>
        <div className='w-[600px] p-4'>
          <Story />
        </div>
      </WorkspaceProvider>
    )
  ],
  parameters: {
    layout: 'centered',
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        createOrganizationMembersHandler(mockOrganizationMembers),
        createWorkspaceMembersHandler(mockWorkspaceMembers),
        createSuccessfulInviteHandler([])
      ]
    }
  },
  args: {
    onSuccess: onSuccessMock,
    onClose: onCloseMock
  }
} satisfies Meta<typeof WorkspaceInviteForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SuccessfulInviteFlow: Story = {
  parameters: {
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        createOrganizationMembersHandler(mockOrganizationMembers),
        createWorkspaceMembersHandler(mockWorkspaceMembers),
        createSuccessfulInviteHandler([
          {
            email: 'user1@example.com',
            workspaceIds: [WORKSPACE_ID],
            role: 'USER',
            from: 'current.user@example.com',
            isEmailSent: true
          },
          {
            email: 'user2@example.com',
            workspaceIds: [WORKSPACE_ID],
            role: 'ADMIN',
            from: 'current.user@example.com',
            isEmailSent: true
          }
        ])
      ]
    }
  },
  play: async ({ canvasElement }) => {
    // Clear optimistic updates before test
    optimisticWorkspaceInvites.clear();
    optimisticOrganizationInvites.clear();

    const canvas = within(canvasElement);
    onSuccessMock.mockClear();
    onCloseMock.mockClear();

    // Add first email
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'user1@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('user1@example.com')).toBeInTheDocument();
    });

    // Add second email
    await userEvent.type(input, 'user2@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('user2@example.com')).toBeInTheDocument();
    });

    // Change role for second email
    const roleSelectors = canvas.getAllByRole('button', { name: /select role/i });
    await userEvent.click(roleSelectors[1]);

    await waitFor(() => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });

    await userEvent.click(screen.getByText('Admin'));

    // Submit form
    const submitButton = canvas.getByRole('button', { name: /invite/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(onSuccessMock).toHaveBeenCalledTimes(1);
      expect(onCloseMock).toHaveBeenCalledTimes(1);
    });
  }
};

export const PartialFailureHandling: Story = {
  parameters: {
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        createOrganizationMembersHandler(mockOrganizationMembers),
        createWorkspaceMembersHandler(mockWorkspaceMembers),
        createSuccessfulInviteHandler([
          {
            email: 'user1@example.com',
            workspaceIds: [WORKSPACE_ID],
            role: 'USER',
            from: 'current.user@example.com',
            isEmailSent: true
          },
          {
            email: 'user2@example.com',
            workspaceIds: [WORKSPACE_ID],
            role: 'ADMIN',
            from: 'current.user@example.com',
            isEmailSent: false,
            error: 'User already exists'
          }
        ])
      ]
    }
  },
  play: async ({ canvasElement }) => {
    // Clear optimistic updates before test
    optimisticWorkspaceInvites.clear();
    optimisticOrganizationInvites.clear();

    const canvas = within(canvasElement);
    onSuccessMock.mockClear();
    onCloseMock.mockClear();

    // Add first email
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'user1@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('user1@example.com')).toBeInTheDocument();
    });

    // Add second email
    await userEvent.type(input, 'user2@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('user2@example.com')).toBeInTheDocument();
    });

    // Submit form
    const submitButton = canvas.getByRole('button', { name: /invite/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(onSuccessMock).not.toHaveBeenCalled();
      expect(onCloseMock).not.toHaveBeenCalled();

      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('user2@example.com')).toBeInTheDocument();
      expect(
        canvas.getByText('Invitation failed for these members. Verify the emails and retry.')
      ).toBeInTheDocument();
    });
  }
};

export const CompleteFailureHandling: Story = {
  parameters: {
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        createOrganizationMembersHandler(mockOrganizationMembers),
        createWorkspaceMembersHandler(mockWorkspaceMembers),
        createSuccessfulInviteHandler([
          {
            email: 'user1@example.com',
            workspaceIds: [WORKSPACE_ID],
            role: 'USER',
            from: 'current.user@example.com',
            isEmailSent: false,
            error: 'Invalid email format'
          },
          {
            email: 'user2@example.com',
            workspaceIds: [WORKSPACE_ID],
            role: 'ADMIN',
            from: 'current.user@example.com',
            isEmailSent: false,
            error: 'User already exists'
          }
        ])
      ]
    }
  },
  play: async ({ canvasElement }) => {
    // Clear optimistic updates before test
    optimisticWorkspaceInvites.clear();
    optimisticOrganizationInvites.clear();

    const canvas = within(canvasElement);
    onSuccessMock.mockClear();
    onCloseMock.mockClear();

    // Add first email
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'user1@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('user1@example.com')).toBeInTheDocument();
    });

    // Add second email
    await userEvent.type(input, 'user2@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('user2@example.com')).toBeInTheDocument();
    });

    // Submit form
    const submitButton = canvas.getByRole('button', { name: /invite/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(onSuccessMock).not.toHaveBeenCalled();
      expect(onCloseMock).not.toHaveBeenCalled();

      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('user1@example.com')).toBeInTheDocument();
      expect(within(workspacesList).getByText('user2@example.com')).toBeInTheDocument();
      expect(
        canvas.getByText('Invitations failed. Verify the emails and retry.')
      ).toBeInTheDocument();
    });
  }
};

export const ApiErrorHandling: Story = {
  parameters: {
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        createOrganizationMembersHandler(mockOrganizationMembers),
        createWorkspaceMembersHandler(mockWorkspaceMembers),
        createErrorInviteHandler()
      ]
    }
  },
  play: async ({ canvasElement }) => {
    // Clear optimistic updates before test
    optimisticWorkspaceInvites.clear();
    optimisticOrganizationInvites.clear();

    const canvas = within(canvasElement);
    onSuccessMock.mockClear();
    onCloseMock.mockClear();

    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'user1@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const list = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(list).getByText('user1@example.com')).toBeInTheDocument();
    });

    const submitButton = canvas.getByRole('button', { name: /invite/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(onSuccessMock).not.toHaveBeenCalled();
      expect(onCloseMock).not.toHaveBeenCalled();

      const list = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(list).getByText('user1@example.com')).toBeInTheDocument();
      expect(canvas.getByText('Failed to invite members. Please try again.')).toBeInTheDocument();
    });
  }
};

export const OptimisticUpdateInMemberList: Story = {
  parameters: {
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        createOrganizationMembersHandler(mockOrganizationMembers),
        createWorkspaceMembersHandler(mockWorkspaceMembers),
        createSuccessfulInviteHandler([
          {
            email: 'new.workspace.member@example.com',
            workspaceIds: [WORKSPACE_ID],
            role: 'USER',
            from: 'current.user@example.com',
            isEmailSent: true
          }
        ])
      ]
    }
  },
  decorators: [
    (Story) => {
      return (
        <WorkspaceProvider workspaceId={WORKSPACE_ID} organizationId={ORGANIZATION_ID}>
          <div className='flex flex-col gap-4 p-4'>
            <div className='border-b pb-4' data-testid='workspace-members'>
              <WorkspaceMembersPage />
            </div>
            <div data-testid='workspace-invite-form'>
              <Story
                onSuccess={() => {
                  // Modal close handled by form
                }}
                onClose={() => {
                  // Modal close handled by form
                }}
              />
            </div>
          </div>
        </WorkspaceProvider>
      );
    }
  ],
  play: async ({ canvasElement }) => {
    // Clear optimistic updates before test
    optimisticWorkspaceInvites.clear();
    optimisticOrganizationInvites.clear();

    const canvas = within(canvasElement);
    onSuccessMock.mockClear();
    onCloseMock.mockClear();

    const membersCanvas = within(canvas.getByTestId('workspace-members'));
    const inviteFormCanvas = within(canvas.getByTestId('workspace-invite-form'));

    await waitFor(() => {
      expect(membersCanvas.getByText('existing.workspace.member@example.com')).toBeInTheDocument();
    });

    expect(membersCanvas.queryByText('new.workspace.member@example.com')).not.toBeInTheDocument();

    const input = inviteFormCanvas.getByRole('textbox');
    await userEvent.type(input, 'new.workspace.member@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const workspacesList = inviteFormCanvas.getByRole('list', { name: /workspaces and roles/i });
      expect(
        within(workspacesList).getByText('new.workspace.member@example.com')
      ).toBeInTheDocument();
    });

    const submitButton = inviteFormCanvas.getByRole('button', { name: /invite members/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(membersCanvas.getAllByText('new.workspace.member@example.com')).toHaveLength(2);
    });
  }
};
