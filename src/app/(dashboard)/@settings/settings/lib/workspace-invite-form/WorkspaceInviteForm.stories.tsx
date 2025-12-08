import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor } from '@storybook/test';
import { HttpResponse, http } from 'msw';
import React from 'react';
import { fn, within } from 'storybook/test';
import { InviteOrganizationMemberResponse, OrganizationMember } from '#/packages/api/organization';
import type { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { WorkspaceInviteForm } from './WorkspaceInviteForm';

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
  http.get('*/organizations/:organizationId/members', () => HttpResponse.json(members));

const createWorkspaceMembersHandler = (members: WorkspaceMember[]) =>
  http.get('*/workspace/:workspaceId/member', () => HttpResponse.json(members));

const createSuccessfulInviteHandler = (invites: InviteOrganizationMemberResponse['invites']) => {
  const response: InviteOrganizationMemberResponse = {
    invites,
    summary: {
      totalInvites: invites.length,
      emailsSent: invites.filter((invite) => invite.isEmailSent).length,
      emailsFailed: invites.filter((invite) => invite.error).length
    }
  };
  return http.post('*/organizations/:organizationId/invites', () => HttpResponse.json(response));
};

const createErrorInviteHandler = () =>
  http.post('*/organizations/:organizationId/invites', () =>
    HttpResponse.json({ error: 'Internal server error' }, { status: 500 })
  );

const onSuccessMock = fn();
const onCloseMock = fn();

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
