import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor, within } from '@storybook/test';
import { HttpResponse, http } from 'msw';
import { fn } from 'storybook/test';
import { OrganizationMember, useReadOrganizationMembers } from '#/packages/api/organization';
import { Role } from '#/packages/permissions/permissions';
import { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { useMembersQuery } from '#/packages/workspace-member/queries/useMembersQuery';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { OrganizationMemberSnippet } from './OrganizationMemberSnippet';
import { WorkspaceMemberSnippet } from '../workspace-member-snippet/WorkspaceMemberSnippet';

const CURRENT_USER_ID = 'current-user-123';

const createUserHandlerWithRole = (role: IUserInfo['user']['role']) =>
  http.get('*/user/me', () => {
    return HttpResponse.json<IUserInfo>({
      user: {
        id: CURRENT_USER_ID,
        email: 'john.doe@example.com',
        firstName: 'John',
        lastName: 'Doe',
        role,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        lastLogin: Date.now()
      }
    });
  });

const createUserHandler = (userId: string = CURRENT_USER_ID) =>
  http.get('*/user/me', () => {
    return HttpResponse.json<IUserInfo>({
      user: {
        id: userId,
        email: 'john.doe@example.com',
        firstName: 'John',
        lastName: 'Doe',
        role: 'ADMIN',
        createdAt: Date.now(),
        updatedAt: Date.now(),
        lastLogin: Date.now()
      }
    });
  });

const createRevokeInviteHandler = (inviteId: string, spy?: ReturnType<typeof fn>) =>
  http.delete(`*/organizations/:organizationId/invites/${inviteId}`, async () => {
    spy?.();
    return new HttpResponse(null, { status: 204 });
  });

const createResendInviteHandler = (inviteId: string, spy?: ReturnType<typeof fn>) =>
  http.post(`*/organizations/:organizationId/invites/${inviteId}/resend`, async ({ request }) => {
    const body = await request.json();
    spy?.(body);
    return new HttpResponse(null, { status: 204 });
  });

const ORGANIZATION_ID = 'organization-1';

const mockAcceptedMember: OrganizationMember = {
  userId: 'user-789',
  email: 'jane.smith@example.com',
  firstName: 'Jane',
  lastName: 'Smith',
  profilePictureUrl: 'https://example.com/jane.jpg',
  role: 'ADMIN',
  accepted: true,
  memberId: 'member-123',
  workspaces: [
    { id: 'workspace-1', name: 'Workspace Alpha' },
    { id: 'workspace-2', name: 'Workspace Beta' }
  ]
};

const mockPendingMember: OrganizationMember = {
  accepted: false,
  inviteId: 'invite-123',
  email: 'jane.smith.invited@example.com',
  role: 'ADMIN',
  workspaces: [
    { id: 'workspace-1', name: 'Workspace Alpha' },
    { id: 'workspace-2', name: 'Workspace Beta' }
  ]
};

const meta = {
  title: 'Settings/OrganizationMemberSnippet',
  component: OrganizationMemberSnippet,
  decorators: [
    (Story) => (
      <WorkspaceProvider workspaceId='workspace-1' organizationId='organization-1'>
        <Story />
      </WorkspaceProvider>
    )
  ],
  parameters: {
    layout: 'centered'
  }
} satisfies Meta<typeof OrganizationMemberSnippet>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AcceptedOrganizationMember: Story = {
  args: {
    user: mockAcceptedMember
  },
  parameters: {
    msw: {
      handlers: [createUserHandler()]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByText('Jane Smith')).toBeInTheDocument();
    });

    expect(canvas.getByText('jane.smith@example.com')).toBeInTheDocument();
    expect(canvas.getByText('Active')).toBeInTheDocument();

    const workspacesButton = canvas.getByRole('button', { name: "Member's workspaces" });
    expect(workspacesButton).toHaveTextContent('2 workspaces');
    await userEvent.click(workspacesButton);

    await waitFor(() => {
      expect(screen.getByText('Workspace Alpha')).toBeInTheDocument();
      expect(screen.getByText('Workspace Beta')).toBeInTheDocument();
    });

    // due to the workspace select setting aria-hidden to true on the root element, we need to close the dropdown (and its overlay)
    // in order to find other elements in the document
    await userEvent.keyboard('{Escape}');

    waitFor(() => {
      const roleButton = canvas.getByRole('button', { name: 'Select role' });
      expect(roleButton).toHaveTextContent('Admin');
    });
  }
};

export const PendingOrganizationMember: Story = {
  args: {
    user: mockPendingMember
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('ADMIN')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getAllByText('jane.smith.invited@example.com')).toHaveLength(2);
    });

    expect(canvas.getByText('Pending')).toBeInTheDocument();

    waitFor(async () => {
      const menuButton = canvas.getByRole('button', { name: 'Toggle organization member actions' });
      await userEvent.click(menuButton);
    });

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Revoke invite/i })).toBeEnabled();
    });
  }
};

export const RemoveMember: Story = {
  args: {
    user: mockAcceptedMember
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('ADMIN')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(async () => {
      expect(canvas.getByText('Jane Smith')).toBeInTheDocument();
      const menuButton = canvas.getByRole('button', { name: 'Toggle organization member actions' });
      await userEvent.click(menuButton);
    });

    const removeButton = await screen.findByRole('button', { name: /Remove member/i });
    await userEvent.click(removeButton);

    const modal = await screen.findByRole('alertdialog');
    const modalContent = within(modal);
    expect(modalContent.getByText(mockAcceptedMember.email)).toBeInTheDocument();
  }
};

const revokeInviteSpy = fn();

export const RevokeInvite: Story = {
  args: {
    user: mockPendingMember
  },
  parameters: {
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        createRevokeInviteHandler(mockPendingMember.inviteId, revokeInviteSpy)
      ]
    }
  },
  play: async ({ canvasElement }) => {
    revokeInviteSpy.mockClear?.();
    const canvas = within(canvasElement);

    await waitFor(async () => {
      expect(canvas.getAllByText(mockPendingMember.email)).toHaveLength(2);
      const menuButton = canvas.getByRole('button', { name: 'Toggle organization member actions' });
      await userEvent.click(menuButton);
    });

    const revokeButton = await screen.findByRole('button', { name: /Revoke invite/i });
    await userEvent.click(revokeButton);

    const modal = await screen.findByRole('alertdialog');
    const modalContent = within(modal);
    expect(modalContent.getByText(mockPendingMember.email)).toBeInTheDocument();

    const confirmButton = screen.getByRole('button', { name: /^Revoke$/i });
    await userEvent.click(confirmButton);

    await waitFor(() => {
      expect(revokeInviteSpy).toHaveBeenCalledTimes(1);
    });
  }
};

const resendInviteSpy = fn();

export const ResendInvite: Story = {
  args: {
    user: mockPendingMember
  },
  parameters: {
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        createResendInviteHandler(mockPendingMember.inviteId, resendInviteSpy)
      ]
    }
  },
  play: async ({ canvasElement }) => {
    resendInviteSpy.mockClear?.();
    const canvas = within(canvasElement);

    await waitFor(async () => {
      expect(canvas.getAllByText(mockPendingMember.email)).toHaveLength(2);
      const menuButton = canvas.getByRole('button', { name: 'Toggle organization member actions' });
      await userEvent.click(menuButton);
    });

    const resendButton = await screen.findByRole('button', { name: /Resend invite/i });
    await userEvent.click(resendButton);

    await waitFor(() => {
      expect(resendInviteSpy).toHaveBeenCalledTimes(1);
      expect(screen.getByText('Invite was resent successfully')).toBeInTheDocument();
    });
  }
};

export const ResendInviteFailure: Story = {
  args: {
    user: mockPendingMember
  },
  parameters: {
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        http.post('*/organizations/:organizationId/invites/resend', () =>
          HttpResponse.json(
            { message: 'Unable to resend invite' },
            {
              status: 500,
              statusText: 'Internal Server Error'
            }
          )
        )
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(async () => {
      expect(canvas.getAllByText(mockPendingMember.email)).toHaveLength(2);
      const menuButton = canvas.getByRole('button', { name: 'Toggle organization member actions' });
      await userEvent.click(menuButton);
    });

    const resendButton = await screen.findByRole('button', { name: /Resend invite/i });
    await userEvent.click(resendButton);

    waitFor(() => {
      expect(screen.getByText('Failed to resend invite')).toBeInTheDocument();
    });
  }
};

export const RemoveMemberVisibleWhenCurrentUserGteMember: Story = {
  args: {
    user: { ...mockAcceptedMember, role: 'ADMIN' }
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('ADMIN')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(async () => {
      expect(canvas.getByText('Jane Smith')).toBeInTheDocument();
      const menuButton = canvas.getByRole('button', { name: 'Toggle organization member actions' });
      await userEvent.click(menuButton);
      expect(screen.getByRole('button', { name: /Remove member/i })).toBeEnabled();
    });
  }
};

export const RemoveMemberHiddenWhenCurrentUserLtMember: Story = {
  args: {
    user: { ...mockAcceptedMember, role: 'ADMIN' }
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('USER')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => {
      expect(canvas.getByText('Jane Smith')).toBeInTheDocument();
    });

    expect(screen.queryByRole('button', { name: /Revoke invite/i })).not.toBeInTheDocument();

    expect(
      canvas.queryByRole('button', { name: 'Toggle organization member actions' })
    ).not.toBeInTheDocument();
  }
};

export const RevokeInviteVisibleWhenCurrentUserGteMember: Story = {
  args: {
    user: { ...mockPendingMember, role: 'ADMIN' }
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('ADMIN')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(async () => {
      expect(canvas.getAllByText(mockPendingMember.email)).toHaveLength(2);
      const menuButton = canvas.getByRole('button', { name: 'Toggle organization member actions' });
      await userEvent.click(menuButton);
      expect(screen.getByRole('button', { name: /Revoke invite/i })).toBeEnabled();
    });
  }
};

export const RevokeInviteHiddenWhenCurrentUserLtMember: Story = {
  args: {
    user: { ...mockPendingMember, role: 'ADMIN' }
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('USER')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => {
      expect(canvas.getAllByText(mockPendingMember.email)).toHaveLength(2);
    });

    expect(
      canvas.queryByRole('button', { name: 'Toggle organization member actions' })
    ).not.toBeInTheDocument();
  }
};

export const RevokeInviteDisabledWhenCurrentUserIsGuest: Story = {
  args: {
    user: { ...mockPendingMember, role: 'GUEST' }
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('GUEST')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => {
      expect(canvas.getAllByText(mockPendingMember.email)).toHaveLength(2);
    });

    expect(
      screen.queryByRole('button', { name: 'Toggle organization member actions' })
    ).not.toBeInTheDocument();
  }
};

export const RemoveMemberAndRevokeInviteDisabledWhenCurrentUserIsGuest: Story = {
  args: {
    user: { ...mockAcceptedMember, role: 'GUEST' }
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('GUEST')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => {
      expect(canvas.getByText('Jane Smith')).toBeInTheDocument();
    });

    expect(
      screen.queryByRole('button', { name: 'Toggle organization member actions' })
    ).not.toBeInTheDocument();
  }
};

const updateOrganizationMemberRoleSpy = fn();
const updateOrganizationInviteRoleSpy = fn();
// Track role updates for members
const memberRoleOptimisticUpdates = new Map<string, Role>();
// Track role updates for invites
const inviteRoleOptimisticUpdates = new Map<string, Role>();
// Track role updates for workspace members (invites)
const workspaceMemberRoleOptimisticUpdates = new Map<string, Role>();

const WORKSPACE_ID = 'workspace-1';

const mockWorkspacePendingMember: WorkspaceMember = {
  accepted: false,
  inviteId: mockPendingMember.inviteId,
  email: mockPendingMember.email,
  role: 'USER'
};

const mockWorkspaceAcceptedMember: WorkspaceMember = {
  accepted: true,
  userId: mockAcceptedMember.userId,
  memberId: mockAcceptedMember.memberId,
  email: mockAcceptedMember.email,
  firstName: mockAcceptedMember.firstName,
  lastName: mockAcceptedMember.lastName,
  profilePictureUrl: mockAcceptedMember.profilePictureUrl,
  role: 'USER'
};

export const RoleSelectorDisabledWhenUserEditsAdmin: Story = {
  args: {
    user: { ...mockAcceptedMember, role: 'ADMIN' }
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('USER')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => {
      expect(canvas.getByText('Jane Smith')).toBeInTheDocument();
      const roleButton = canvas.getByRole('button', { name: 'Select role' });
      expect(roleButton).toBeDisabled();
    });
  }
};

export const RoleSelectorDisabledWhenGuestEditsUser: Story = {
  args: {
    user: { ...mockAcceptedMember, role: 'USER' }
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('GUEST')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => {
      expect(canvas.getByText('Jane Smith')).toBeInTheDocument();
      const roleButton = canvas.getByRole('button', { name: 'Select role' });
      expect(roleButton).toBeDisabled();
    });
  }
};

export const RoleSelectorDisabledWhenGuestEditsAdmin: Story = {
  args: {
    user: { ...mockAcceptedMember, role: 'ADMIN' }
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('GUEST')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => {
      expect(canvas.getByText('Jane Smith')).toBeInTheDocument();
      const roleButton = canvas.getByRole('button', { name: 'Select role' });
      expect(roleButton).toBeDisabled();
    });
  }
};

export const SuccessfulAcceptedMemberRoleUpdate: Story = {
  parameters: {
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        http.get(`*/organizations/${ORGANIZATION_ID}/members`, () => {
          const members: OrganizationMember[] = [
            {
              ...mockAcceptedMember,
              role: memberRoleOptimisticUpdates.get(mockAcceptedMember.userId) ?? 'USER'
            }
          ];
          return HttpResponse.json<OrganizationMember[]>(members);
        }),
        http.get(`*/workspace/${WORKSPACE_ID}/member`, () => {
          const workspaceMembers: WorkspaceMember[] = [
            {
              ...mockWorkspaceAcceptedMember,
              role: memberRoleOptimisticUpdates.get(mockAcceptedMember.userId) ?? 'USER'
            }
          ];
          return HttpResponse.json<WorkspaceMember[]>(workspaceMembers);
        }),
        http.patch(
          `*/organizations/${ORGANIZATION_ID}/members/${mockAcceptedMember.userId}`,
          async ({ request }) => {
            const body = (await request.json()) as { role: Role };
            updateOrganizationMemberRoleSpy(body);
            memberRoleOptimisticUpdates.set(mockAcceptedMember.userId, body.role);
            return HttpResponse.json({ success: true });
          }
        )
      ]
    }
  },
  decorators: [
    (Story, context) => {
      const { data: orgMembers } = useReadOrganizationMembers();
      const { data: workspaceMembers } = useMembersQuery();
      const orgAcceptedMember = orgMembers?.find((member) => member.accepted);
      const workspaceAcceptedMember = workspaceMembers?.find(
        (member) => member.accepted && member.userId === mockAcceptedMember.userId
      );

      return (
        <div className='flex flex-col gap-4 p-4'>
          <div className='border-b pb-4'>
            <h3 className='text-sm font-semibold mb-2'>Organization Member</h3>
            <OrganizationMemberSnippet
              user={orgAcceptedMember ?? context.args.user}
              isLoading={!orgAcceptedMember}
            />
          </div>
          <div>
            <h3 className='text-sm font-semibold mb-2'>Workspace Member</h3>
            <WorkspaceMemberSnippet
              user={workspaceAcceptedMember ?? mockWorkspaceAcceptedMember}
              isLoading={!workspaceAcceptedMember}
            />
          </div>
        </div>
      );
    }
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByText('Organization Member')).toBeInTheDocument();
      expect(canvas.getByText('Workspace Member')).toBeInTheDocument();
    });

    const orgMemberSection = canvas.getByText('Organization Member').closest('div');
    const orgMemberCanvas = orgMemberSection ? within(orgMemberSection as HTMLElement) : canvas;

    await waitFor(() => {
      expect(orgMemberCanvas.getByText('User')).toBeInTheDocument();
    });

    const orgRoleButton = orgMemberCanvas.getByRole('button', { name: 'Select role' });
    await userEvent.click(orgRoleButton);

    const dropdownMenu = within(screen.getByRole('menu'));
    await userEvent.click(dropdownMenu.getByText('Admin'));

    await waitFor(() => {
      expect(updateOrganizationMemberRoleSpy).toHaveBeenCalledWith({ role: 'ADMIN' });
      expect(updateOrganizationMemberRoleSpy).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
      expect(orgMemberCanvas.getByText('Admin')).toBeInTheDocument();
      const workspaceMemberSection = canvas.getByText('Workspace Member').closest('div');
      const workspaceMemberCanvas = workspaceMemberSection
        ? within(workspaceMemberSection as HTMLElement)
        : canvas;
      expect(workspaceMemberCanvas.getByText('Admin')).toBeInTheDocument();
    });
  }
};

export const FailedAcceptedMemberRoleUpdate: Story = {
  parameters: {
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        http.get(`*/organizations/${ORGANIZATION_ID}/members`, () => {
          const members: OrganizationMember[] = [
            {
              ...mockAcceptedMember,
              role: memberRoleOptimisticUpdates.get(mockAcceptedMember.userId) ?? 'USER'
            }
          ];
          return HttpResponse.json<OrganizationMember[]>(members);
        }),
        http.get(`*/workspace/${WORKSPACE_ID}/member`, () => {
          const workspaceMembers: WorkspaceMember[] = [
            {
              ...mockWorkspaceAcceptedMember,
              role: memberRoleOptimisticUpdates.get(mockAcceptedMember.userId) ?? 'USER'
            }
          ];
          return HttpResponse.json<WorkspaceMember[]>(workspaceMembers);
        }),
        http.patch(
          `*/organizations/${ORGANIZATION_ID}/members/${mockAcceptedMember.userId}`,
          async () => {
            await new Promise((resolve) => setTimeout(resolve, 200));
            // Clear the optimistic update from the map since the mutation failed
            memberRoleOptimisticUpdates.delete(mockAcceptedMember.userId);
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
      const { data: orgMembers } = useReadOrganizationMembers();
      const { data: workspaceMembers } = useMembersQuery();
      const orgAcceptedMember = orgMembers?.find((member) => member.accepted);
      const workspaceAcceptedMember = workspaceMembers?.find(
        (member) => member.accepted && member.userId === mockAcceptedMember.userId
      );

      return (
        <div className='flex flex-col gap-4 p-4'>
          <div className='border-b pb-4'>
            <h3 className='text-sm font-semibold mb-2'>Organization Member</h3>
            <OrganizationMemberSnippet
              user={orgAcceptedMember ?? context.args.user}
              isLoading={!orgAcceptedMember}
            />
          </div>
          <div>
            <h3 className='text-sm font-semibold mb-2'>Workspace Member</h3>
            <WorkspaceMemberSnippet
              user={workspaceAcceptedMember ?? mockWorkspaceAcceptedMember}
              isLoading={!workspaceAcceptedMember}
            />
          </div>
        </div>
      );
    }
  ],
  play: async ({ canvasElement }) => {
    // Clear any previous optimistic updates to ensure clean state
    memberRoleOptimisticUpdates.clear();
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByText('Organization Member')).toBeInTheDocument();
      expect(canvas.getByText('Workspace Member')).toBeInTheDocument();
    });

    const orgMemberSection = canvas.getByText('Organization Member').closest('div');
    const orgMemberCanvas = orgMemberSection ? within(orgMemberSection as HTMLElement) : canvas;

    const workspaceMemberSection = canvas.getByText('Workspace Member').closest('div');
    const workspaceMemberCanvas = workspaceMemberSection
      ? within(workspaceMemberSection as HTMLElement)
      : canvas;

    await waitFor(() => {
      expect(orgMemberCanvas.getByText('User')).toBeInTheDocument();
      expect(workspaceMemberCanvas.getByText('User')).toBeInTheDocument();
    });

    const roleButton = orgMemberCanvas.getByRole('button', { name: 'Select role' });
    await userEvent.click(roleButton);
    const dropdownMenu = within(screen.getByRole('menu'));
    await userEvent.click(dropdownMenu.getByText('Admin'));

    // Verify optimistic update appears in both snippets
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
      expect(orgMemberCanvas.getByText('Admin')).toBeInTheDocument();
      expect(workspaceMemberCanvas.getByText('Admin')).toBeInTheDocument();
    });

    // Verify rollback after error
    await waitFor(
      () => {
        expect(screen.getByText('Failed to update organization member role.')).toBeInTheDocument();
        expect(orgMemberCanvas.getByText('User')).toBeInTheDocument();
        expect(workspaceMemberCanvas.getByText('User')).toBeInTheDocument();
      },
      { timeout: 1000 }
    );
  }
};

export const SuccessfulPendingMemberRoleUpdate: Story = {
  parameters: {
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        http.get(`*/organizations/${ORGANIZATION_ID}/members`, () => {
          const invites: OrganizationMember[] = [
            {
              ...mockPendingMember,
              role: inviteRoleOptimisticUpdates.get(mockPendingMember.inviteId) ?? 'USER'
            }
          ];
          return HttpResponse.json<OrganizationMember[]>(invites);
        }),
        http.get(`*/workspace/${WORKSPACE_ID}/member`, () => {
          const workspaceMembers: WorkspaceMember[] = [
            {
              ...mockWorkspacePendingMember,
              role: workspaceMemberRoleOptimisticUpdates.get(mockPendingMember.inviteId) ?? 'USER'
            }
          ];
          return HttpResponse.json<WorkspaceMember[]>(workspaceMembers);
        }),
        http.patch(
          `*/organizations/${ORGANIZATION_ID}/invites/${mockPendingMember.inviteId}`,
          async ({ request }) => {
            const body = (await request.json()) as { role: Role };
            updateOrganizationInviteRoleSpy(body);
            inviteRoleOptimisticUpdates.set(mockPendingMember.inviteId, body.role);
            workspaceMemberRoleOptimisticUpdates.set(mockPendingMember.inviteId, body.role);
            return HttpResponse.json({ success: true });
          }
        )
      ]
    }
  },
  decorators: [
    (Story, context) => {
      const { data: orgMembers } = useReadOrganizationMembers();
      const { data: workspaceMembers } = useMembersQuery();
      const orgPendingMember = orgMembers?.find((member) => !member.accepted);
      const workspacePendingMember = workspaceMembers?.find(
        (member) =>
          !member.accepted && 'inviteId' in member && member.inviteId === mockPendingMember.inviteId
      );

      // Render both snippets stacked vertically
      return (
        <div className='flex flex-col gap-4 p-4'>
          <div className='border-b pb-4'>
            <h3 className='text-sm font-semibold mb-2'>Organization Member</h3>
            <OrganizationMemberSnippet
              user={orgPendingMember ?? context.args.user}
              isLoading={!orgPendingMember}
            />
          </div>
          <div>
            <h3 className='text-sm font-semibold mb-2'>Workspace Member</h3>
            <WorkspaceMemberSnippet
              user={workspacePendingMember ?? mockWorkspacePendingMember}
              isLoading={!workspacePendingMember}
            />
          </div>
        </div>
      );
    }
  ],
  play: async ({ canvasElement }) => {
    // Clear any previous optimistic updates
    inviteRoleOptimisticUpdates.clear();
    workspaceMemberRoleOptimisticUpdates.clear();

    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByText('Organization Member')).toBeInTheDocument();
      expect(canvas.getByText('Workspace Member')).toBeInTheDocument();
    });

    const orgMemberSection = canvas.getByText('Organization Member').closest('div');
    const orgMemberCanvas = orgMemberSection ? within(orgMemberSection as HTMLElement) : canvas;

    await waitFor(() => {
      expect(orgMemberCanvas.getByText('User')).toBeInTheDocument();
    });

    const orgRoleButton = orgMemberCanvas.getByRole('button', { name: 'Select role' });
    await userEvent.click(orgRoleButton);

    const dropdownMenu = within(screen.getByRole('menu'));
    await userEvent.click(dropdownMenu.getByText('Admin'));

    await waitFor(() => {
      expect(updateOrganizationInviteRoleSpy).toHaveBeenCalledWith({ role: 'ADMIN' });
      expect(updateOrganizationInviteRoleSpy).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
      expect(orgMemberCanvas.getByText('Admin')).toBeInTheDocument();
      const workspaceMemberSection = canvas.getByText('Workspace Member').closest('div');
      const workspaceMemberCanvas = workspaceMemberSection
        ? within(workspaceMemberSection as HTMLElement)
        : canvas;
      expect(workspaceMemberCanvas.getByText('Admin')).toBeInTheDocument();
    });
  }
};

export const FailedPendingMemberRoleUpdate: Story = {
  parameters: {
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        http.get(`*/organizations/${ORGANIZATION_ID}/members`, () => {
          const invites: OrganizationMember[] = [
            {
              ...mockPendingMember,
              role: 'USER'
            }
          ];
          return HttpResponse.json<OrganizationMember[]>(invites);
        }),
        http.get(`*/workspace/${WORKSPACE_ID}/member`, () => {
          const workspaceMembers: WorkspaceMember[] = [
            {
              ...mockWorkspacePendingMember,
              role: 'USER'
            }
          ];
          return HttpResponse.json<WorkspaceMember[]>(workspaceMembers);
        }),
        http.patch(
          `*/organizations/${ORGANIZATION_ID}/invites/${mockPendingMember.inviteId}`,
          async () => {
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
      const { data: orgMembers } = useReadOrganizationMembers();
      const { data: workspaceMembers } = useMembersQuery();
      const orgPendingMember = orgMembers?.find((member) => !member.accepted);
      const workspacePendingMember = workspaceMembers?.find(
        (member) =>
          !member.accepted && 'inviteId' in member && member.inviteId === mockPendingMember.inviteId
      );

      return (
        <div className='flex flex-col gap-4 p-4'>
          <div className='border-b pb-4'>
            <h3 className='text-sm font-semibold mb-2'>Organization Member</h3>
            <OrganizationMemberSnippet
              user={orgPendingMember ?? context.args.user}
              isLoading={!orgPendingMember}
            />
          </div>
          <div>
            <h3 className='text-sm font-semibold mb-2'>Workspace Member</h3>
            <WorkspaceMemberSnippet
              user={workspacePendingMember ?? mockWorkspacePendingMember}
              isLoading={!workspacePendingMember}
            />
          </div>
        </div>
      );
    }
  ],
  play: async ({ canvasElement }) => {
    // Clear any previous optimistic updates
    inviteRoleOptimisticUpdates.clear();
    workspaceMemberRoleOptimisticUpdates.clear();

    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByText('Organization Member')).toBeInTheDocument();
      expect(canvas.getByText('Workspace Member')).toBeInTheDocument();
    });

    const orgMemberSection = canvas.getByText('Organization Member').closest('div');
    const orgMemberCanvas = orgMemberSection ? within(orgMemberSection as HTMLElement) : canvas;

    const workspaceMemberSection = canvas.getByText('Workspace Member').closest('div');
    const workspaceMemberCanvas = workspaceMemberSection
      ? within(workspaceMemberSection as HTMLElement)
      : canvas;

    await waitFor(() => {
      expect(orgMemberCanvas.getByText('User')).toBeInTheDocument();
      expect(workspaceMemberCanvas.getByText('User')).toBeInTheDocument();
    });

    const roleButton = orgMemberCanvas.getByRole('button', { name: 'Select role' });
    await userEvent.click(roleButton);
    const dropdownMenu = within(screen.getByRole('menu'));
    await userEvent.click(dropdownMenu.getByText('Admin'));

    // Verify optimistic update appears in both snippets
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
      expect(orgMemberCanvas.getByText('Admin')).toBeInTheDocument();
      expect(workspaceMemberCanvas.getByText('Admin')).toBeInTheDocument();
    });

    // Verify rollback after error
    await waitFor(
      () => {
        expect(screen.getByText('Failed to update organization invite role.')).toBeInTheDocument();
        expect(orgMemberCanvas.getByText('User')).toBeInTheDocument();
        expect(workspaceMemberCanvas.getByText('User')).toBeInTheDocument();
      },
      { timeout: 1000 }
    );
  }
};
