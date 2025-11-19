import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, fn, screen, userEvent, waitFor, within } from '@storybook/test';
import { HttpResponse, http } from 'msw';
import {
  OrganizationMember,
  OrganizationMemberAccepted,
  OrganizationMemberPending,
  useReadOrganizationMembers
} from '#/packages/api/organization';
import { Role } from '#/packages/permissions/permissions';
import type { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { OrganizationMemberRoleSelect } from './OrganizationMemberRoleSelect';

const ORGANIZATION_ID = 'organization-123';

const mockAcceptedMember: OrganizationMemberAccepted = {
  accepted: true,
  memberId: 'member-123',
  userId: 'user-123',
  email: 'john.doe@example.com',
  role: 'USER',
  firstName: 'John',
  lastName: 'Doe',
  profilePictureUrl: 'https://example.com/john.doe.jpg',
  workspaces: [{ id: 'workspace-1', name: 'Workspace 1' }]
};

const mockPendingMember: OrganizationMemberPending = {
  accepted: false,
  inviteId: 'invite-123',
  email: 'john.doe.invited@example.com',
  role: 'USER',
  workspaces: [{ id: 'workspace-1', name: 'Workspace 1' }]
};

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

const meta = {
  title: 'Settings/OrganizationMemberRoleSelect',
  component: OrganizationMemberRoleSelect,
  parameters: {
    layout: 'centered'
  },
  decorators: [
    (Story) => (
      <WorkspaceProvider organizationId={ORGANIZATION_ID}>
        <Story />
      </WorkspaceProvider>
    )
  ]
} satisfies Meta<typeof OrganizationMemberRoleSelect>;

export default meta;

type Story = StoryObj<typeof meta>;

export const CurrentUserIsAdmin: Story = {
  args: {
    member: mockAcceptedMember
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('ADMIN')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const roleButton = await canvas.findByRole('button', { name: 'Select role' });
    await userEvent.click(roleButton);
    const dropdownMenu = within(screen.getByRole('menu'));
    expect(dropdownMenu.getByText('Admin')).toBeInTheDocument();
    expect(dropdownMenu.getByText('User')).toBeInTheDocument();
    expect(dropdownMenu.getByText('Guest')).toBeInTheDocument();
  }
};

export const CurrentUserIsUser: Story = {
  args: {
    member: mockAcceptedMember
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('USER')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const roleButton = await canvas.findByRole('button', { name: 'Select role' });
    await userEvent.click(roleButton);
    const dropdownMenu = within(screen.getByRole('menu'));
    expect(dropdownMenu.getByText('User')).toBeInTheDocument();
    expect(dropdownMenu.getByText('Guest')).toBeInTheDocument();
    expect(dropdownMenu.queryByText('Admin')).not.toBeInTheDocument();
  }
};

export const CurrentUserIsGuest: Story = {
  args: {
    member: {
      ...mockAcceptedMember,
      role: 'GUEST'
    }
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('GUEST')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const roleButton = await canvas.findByRole('button', { name: 'Select role' });
    await userEvent.click(roleButton);
    const dropdownMenu = within(screen.getByRole('menu'));
    expect(dropdownMenu.getByText('Guest')).toBeInTheDocument();
    expect(dropdownMenu.queryByText('Admin')).not.toBeInTheDocument();
    expect(dropdownMenu.queryByText('User')).not.toBeInTheDocument();
  }
};

export const DisabledWhenUserEditsAdmin: Story = {
  args: {
    member: {
      ...mockAcceptedMember,
      role: 'ADMIN'
    }
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('USER')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const roleButton = await canvas.findByRole('button', { name: 'Select role' });
    expect(roleButton).toBeDisabled();
  }
};

export const DisabledWhenGuestEditsUser: Story = {
  args: {
    member: {
      ...mockAcceptedMember,
      role: 'USER'
    }
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('GUEST')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const roleButton = await canvas.findByRole('button', { name: 'Select role' });
    expect(roleButton).toBeDisabled();
  }
};

export const DisabledWhenGuestEditsAdmin: Story = {
  args: {
    member: {
      ...mockAcceptedMember,
      role: 'ADMIN'
    }
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('GUEST')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const roleButton = await canvas.findByRole('button', { name: 'Select role' });
    expect(roleButton).toBeDisabled();
  }
};

const updateOrganizationMemberRoleSpy = fn();
// Track role updates for members
const memberRoleOptimisticUpdates = new Map<string, Role>();

export const SuccessfulAcceptedMemberRoleUpdate: Story = {
  args: {
    member: { ...mockAcceptedMember, role: 'USER' }
  },
  parameters: {
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        http.get(`*/organizations/${ORGANIZATION_ID}/members`, () => {
          const members: OrganizationMember[] = [
            {
              ...mockAcceptedMember,
              role:
                memberRoleOptimisticUpdates.get(mockAcceptedMember.userId) ??
                mockAcceptedMember.role
            }
          ];
          return HttpResponse.json<OrganizationMember[]>(members);
        }),
        http.patch(
          `*/organizations/${ORGANIZATION_ID}/members/${mockAcceptedMember.userId}`,
          async ({ request }) => {
            const body = (await request.json()) as { role: Role };
            updateOrganizationMemberRoleSpy(body);
            // Update the tracked role so subsequent GET requests return the updated role
            memberRoleOptimisticUpdates.set(mockAcceptedMember.userId, body.role);
            return HttpResponse.json({ success: true });
          }
        )
      ]
    }
  },
  decorators: [
    (Story, context) => {
      const { data: members } = useReadOrganizationMembers();
      const acceptedMember = members?.find((member) => member.accepted);
      // Override args.member with the member from query cache (which includes optimistic updates)
      return (
        <Story
          {...context}
          args={{ ...context.args, member: acceptedMember ?? context.args.member }}
        />
      );
    }
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    waitFor(() => {
      expect(canvas.getByText('User')).toBeInTheDocument();
    });
    const roleButton = await canvas.findByRole('button', { name: 'Select role' });
    await userEvent.click(roleButton);
    const dropdownMenu = within(screen.getByRole('menu'));
    await userEvent.click(dropdownMenu.getByText('Admin'));

    waitFor(() => {
      expect(updateOrganizationMemberRoleSpy).toHaveBeenCalledWith({ role: 'ADMIN' });
      expect(updateOrganizationMemberRoleSpy).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
      expect(canvas.getByText('Admin')).toBeInTheDocument();
    });
  }
};

export const FailedAcceptedMemberRoleUpdate: Story = {
  args: {
    member: { ...mockAcceptedMember, role: 'USER' }
  },
  parameters: {
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        http.get(`*/organizations/${ORGANIZATION_ID}/members`, () => {
          const members: OrganizationMember[] = [
            {
              ...mockAcceptedMember,
              role:
                memberRoleOptimisticUpdates.get(mockAcceptedMember.userId) ??
                mockAcceptedMember.role
            }
          ];
          return HttpResponse.json<OrganizationMember[]>(members);
        }),
        http.patch(
          `*/organizations/${ORGANIZATION_ID}/members/${mockAcceptedMember.userId}`,
          async () => {
            // short delay to ensure optimistic update is applied
            await new Promise((resolve) => setTimeout(resolve, 200));
            return HttpResponse.json(
              { error: 'Failed to update organization member role.' },
              { status: 500 }
            );
          }
        )
      ]
    }
  },
  decorators: [
    (Story, context) => {
      const { data: members } = useReadOrganizationMembers();
      const acceptedMember = members?.find((member) => member.accepted);
      // Override args.member with the member from query cache (which includes optimistic updates)
      return (
        <Story
          {...context}
          args={{ ...context.args, member: acceptedMember ?? context.args.member }}
        />
      );
    }
  ],
  play: async ({ canvasElement: _canvasElement }) => {
    const canvas = within(_canvasElement);
    waitFor(() => {
      expect(canvas.getByText('User')).toBeInTheDocument();
    });
    const roleButton = await canvas.findByRole('button', { name: 'Select role' });
    await userEvent.click(roleButton);
    const dropdownMenu = within(screen.getByRole('menu'));
    await userEvent.click(dropdownMenu.getByText('Admin'));

    waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
      // optimistically updated
      expect(canvas.getByText('Admin')).toBeInTheDocument();
    });

    waitFor(() => {
      expect(screen.getByText('Failed to update organization member role.')).toBeInTheDocument();
      // reverts to original role after failure
      expect(canvas.getByText('User')).toBeInTheDocument();
    });
  }
};

const updateOrganizationInviteRoleSpy = fn();
// Track role updates for invites
const inviteRoleOptimisticUpdates = new Map<string, Role>();
export const SuccessfulPendingMemberRoleUpdate: Story = {
  args: {
    member: { ...mockPendingMember, role: 'USER' }
  },
  parameters: {
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        http.get(`*/organizations/${ORGANIZATION_ID}/members`, () => {
          const invites: OrganizationMemberPending[] = [
            {
              ...mockPendingMember,
              role:
                inviteRoleOptimisticUpdates.get(mockPendingMember.inviteId) ??
                mockPendingMember.role
            }
          ];
          return HttpResponse.json<OrganizationMemberPending[]>(invites);
        }),
        http.patch(
          `*/organizations/${ORGANIZATION_ID}/invites/${mockPendingMember.inviteId}`,
          async ({ request }) => {
            const body = (await request.json()) as { role: Role };
            updateOrganizationInviteRoleSpy(body);
            // Update the tracked role so subsequent GET requests return the updated role
            inviteRoleOptimisticUpdates.set(mockPendingMember.inviteId, body.role);
            return HttpResponse.json({ success: true });
          }
        )
      ]
    }
  },
  decorators: [
    (Story, context) => {
      const { data: members } = useReadOrganizationMembers();
      const pendingMember = members?.find((member) => !member.accepted);
      // Override args.member with the member from query cache (which includes optimistic updates)
      return (
        <Story
          {...context}
          args={{ ...context.args, member: pendingMember ?? context.args.member }}
        />
      );
    }
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    waitFor(() => {
      expect(canvas.getByText('User')).toBeInTheDocument();
    });
    const roleButton = await canvas.findByRole('button', { name: 'Select role' });
    await userEvent.click(roleButton);
    const dropdownMenu = within(screen.getByRole('menu'));
    await userEvent.click(dropdownMenu.getByText('Admin'));
    waitFor(() => {
      expect(updateOrganizationInviteRoleSpy).toHaveBeenCalledWith({ role: 'ADMIN' });
      expect(updateOrganizationInviteRoleSpy).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
      expect(canvas.getByText('Admin')).toBeInTheDocument();
    });
  }
};

export const FailedPendingMemberRoleUpdate: Story = {
  args: {
    member: { ...mockPendingMember, role: 'USER' }
  },
  parameters: {
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        http.get(`*/organizations/${ORGANIZATION_ID}/members`, () => {
          const invites: OrganizationMemberPending[] = [
            {
              ...mockPendingMember,
              role: mockPendingMember.role
            }
          ];
          return HttpResponse.json<OrganizationMemberPending[]>(invites);
        }),
        http.patch(
          `*/organizations/${ORGANIZATION_ID}/invites/${mockPendingMember.inviteId}`,
          async () => {
            // short delay to ensure optimistic update is applied
            await new Promise((resolve) => setTimeout(resolve, 200));
            return HttpResponse.json(
              { error: 'Failed to update organization invite role.' },
              { status: 500 }
            );
          }
        )
      ]
    }
  },
  decorators: [
    (Story, context) => {
      const { data: members } = useReadOrganizationMembers();
      const pendingMember = members?.find((member) => !member.accepted);
      // Override args.member with the member from query cache (which includes optimistic updates)
      return (
        <Story
          {...context}
          args={{ ...context.args, member: pendingMember ?? context.args.member }}
        />
      );
    }
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    waitFor(() => {
      expect(canvas.getByText('User')).toBeInTheDocument();
    });
    const roleButton = await canvas.findByRole('button', { name: 'Select role' });
    await userEvent.click(roleButton);
    const dropdownMenu = within(screen.getByRole('menu'));
    await userEvent.click(dropdownMenu.getByText('Admin'));

    waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
      // optimistically updated
      expect(canvas.getByText('Admin')).toBeInTheDocument();
    });

    waitFor(() => {
      expect(screen.getByText('Failed to update organization invite role.')).toBeInTheDocument();
      // reverts to original role after failure
      expect(canvas.getByText('User')).toBeInTheDocument();
    });
  }
};
