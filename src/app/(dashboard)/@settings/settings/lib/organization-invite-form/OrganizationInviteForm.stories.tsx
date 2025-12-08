import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor } from '@storybook/test';
import { HttpResponse, http } from 'msw';
import React from 'react';
import { fn, within } from 'storybook/test';
import {
  InviteOrganizationMemberResponse,
  OrganizationWorkspace
} from '#/packages/api/organization';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import type { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { OrganizationInviteForm } from './OrganizationInviteForm';

const ORGANIZATION_ID = 'organization-1';

const mockWorkspaces: OrganizationWorkspace[] = [
  {
    id: 'workspace-1',
    name: 'Workspace 1',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    deletedAt: null,
    logo: null,
    website: null,
    airbyteWorkspaceId: 'airbyte-1',
    adsAccount: [],
    timezone: 'UTC',
    subscriptionType: SubscriptionType.PROFESSIONAL,
    organizationId: ORGANIZATION_ID
  },
  {
    id: 'workspace-2',
    name: 'Workspace 2',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    deletedAt: null,
    logo: null,
    website: null,
    airbyteWorkspaceId: 'airbyte-2',
    adsAccount: [],
    timezone: 'UTC',
    subscriptionType: SubscriptionType.PROFESSIONAL,
    organizationId: ORGANIZATION_ID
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

const createWorkspacesHandler = (workspaces: OrganizationWorkspace[]) =>
  http.get('*/organizations/:organizationId/workspaces', () => HttpResponse.json(workspaces));

const createInviteHandler = (invites: InviteOrganizationMemberResponse['invites']) => {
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
  title: 'Settings/OrganizationInviteForm',
  component: OrganizationInviteForm,
  decorators: [
    (Story) => (
      <WorkspaceProvider workspaceId='workspace-1' organizationId={ORGANIZATION_ID}>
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
        createWorkspacesHandler(mockWorkspaces),
        createInviteHandler([])
      ]
    }
  },
  args: {
    onSuccess: onSuccessMock,
    onClose: onCloseMock
  }
} satisfies Meta<typeof OrganizationInviteForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SuccessfulInviteFlow: Story = {
  parameters: {
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        createWorkspacesHandler(mockWorkspaces),
        createInviteHandler([
          {
            email: 'user1@example.com',
            workspaceIds: ['workspace-1'],
            role: 'USER',
            from: 'current.user@example.com',
            isEmailSent: true
          },
          {
            email: 'user2@example.com',
            workspaceIds: ['workspace-2'],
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

    await waitFor(async () => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('user1@example.com')).toBeInTheDocument();
      const workspaceSelector1 = within(workspacesList).getByRole('button', {
        name: /select workspaces/i
      });
      await userEvent.click(workspaceSelector1);
    });

    await waitFor(() => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });

    await userEvent.click(screen.getByText('Workspace 1'));

    await userEvent.click(canvasElement);
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });

    // Add second email
    await userEvent.type(input, 'user2@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(async () => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('user2@example.com')).toBeInTheDocument();
      const workspaceSelector2 = within(workspacesList).getByRole('button', {
        name: /select workspaces/i
      });
      await userEvent.click(workspaceSelector2);
    });

    await waitFor(() => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });

    await userEvent.click(screen.getByText('Workspace 2'));

    await userEvent.click(canvasElement);
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });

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
        createWorkspacesHandler(mockWorkspaces),
        createInviteHandler([
          {
            email: 'user1@example.com',
            workspaceIds: ['workspace-1'],
            role: 'USER',
            from: 'current.user@example.com',
            isEmailSent: true
          },
          {
            email: 'user2@example.com',
            workspaceIds: ['workspace-2'],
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

    await waitFor(async () => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('user1@example.com')).toBeInTheDocument();
      const workspaceSelector1 = within(workspacesList).getByRole('button', {
        name: /select workspaces/i
      });
      await userEvent.click(workspaceSelector1);
    });

    await waitFor(() => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });

    await userEvent.click(screen.getByText('Workspace 1'));

    await userEvent.click(canvasElement);
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });

    // Add second email
    await userEvent.type(input, 'user2@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(async () => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('user2@example.com')).toBeInTheDocument();
      const workspaceSelector2 = within(workspacesList).getByRole('button', {
        name: /select workspaces/i
      });
      await userEvent.click(workspaceSelector2);
    });

    await waitFor(() => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });

    await userEvent.click(screen.getByText('Workspace 2'));

    await userEvent.click(canvasElement);
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });

    // Submit form
    const submitButton = canvas.getByRole('button', { name: /invite/i });
    await userEvent.click(submitButton);

    await waitFor(async () => {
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
        createWorkspacesHandler(mockWorkspaces),
        createInviteHandler([
          {
            email: 'user1@example.com',
            workspaceIds: ['workspace-1'],
            role: 'USER',
            from: 'current.user@example.com',
            isEmailSent: false,
            error: 'Invalid email format'
          },
          {
            email: 'user2@example.com',
            workspaceIds: ['workspace-2'],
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

    await waitFor(async () => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('user1@example.com')).toBeInTheDocument();
      const workspaceSelector1 = within(workspacesList).getByRole('button', {
        name: /select workspaces/i
      });
      await userEvent.click(workspaceSelector1);
    });

    await waitFor(() => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });

    await userEvent.click(screen.getByText('Workspace 1'));

    await userEvent.click(canvasElement);
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });

    // Add second email
    await userEvent.type(input, 'user2@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(async () => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('user2@example.com')).toBeInTheDocument();
      const workspaceSelector2 = within(workspacesList).getByRole('button', {
        name: /select workspaces/i
      });
      await userEvent.click(workspaceSelector2);
    });

    await waitFor(() => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });

    await userEvent.click(screen.getByText('Workspace 2'));

    await userEvent.click(canvasElement);
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });

    // Submit form
    const submitButton = canvas.getByRole('button', { name: /invite/i });
    await userEvent.click(submitButton);

    await waitFor(async () => {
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
        createWorkspacesHandler(mockWorkspaces),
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

    await waitFor(async () => {
      const list = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(list).getByText('user1@example.com')).toBeInTheDocument();
      const workspaceSelector = within(list).getByRole('button', {
        name: /select workspaces/i
      });
      await userEvent.click(workspaceSelector);
    });

    await waitFor(() => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });

    await userEvent.click(screen.getByText('Workspace 1'));

    await userEvent.click(canvasElement);
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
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
