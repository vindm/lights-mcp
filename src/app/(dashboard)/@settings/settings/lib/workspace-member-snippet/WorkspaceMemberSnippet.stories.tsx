import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, fn, screen, userEvent, waitFor, within } from '@storybook/test';
import { HttpResponse, http } from 'msw';
import { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { WorkspaceMemberSnippet } from './WorkspaceMemberSnippet';

const CURRENT_USER_ID = 'current-user-123';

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

const createResendInviteHandler = (inviteId: string, spy?: ReturnType<typeof fn>) =>
  http.post(`*/invite/${inviteId}/resend`, async () => {
    spy?.();
    return new HttpResponse(null, { status: 204 });
  });

const createRevokeInviteHandler = (inviteId: string, spy?: ReturnType<typeof fn>) =>
  http.delete(`*/invite/${inviteId}`, async () => {
    spy?.();
    return new HttpResponse(null, { status: 204 });
  });

const mockAcceptedMember: WorkspaceMember = {
  accepted: true,
  userId: 'user-456',
  memberId: 'member-123',
  email: 'john.doe@example.com',
  firstName: 'John',
  lastName: 'Doe',
  profilePictureUrl: 'https://example.com/john.doe.jpg',
  role: 'ADMIN'
};

const mockPendingMember: WorkspaceMember = {
  accepted: false,
  inviteId: 'invite-123',
  email: 'john.doe.invited@example.com',
  role: 'ADMIN'
};

const meta = {
  title: 'Settings/WorkspaceMemberSnippet',
  component: WorkspaceMemberSnippet,
  parameters: {
    layout: 'centered'
  }
} satisfies Meta<typeof WorkspaceMemberSnippet>;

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
      expect(canvas.getByText('John Doe')).toBeInTheDocument();
    });

    expect(canvas.getByText('john.doe@example.com')).toBeInTheDocument();
    expect(canvas.getByText('Admin')).toBeInTheDocument();
  }
};

export const PendingWorkspaceMember: Story = {
  args: {
    user: mockPendingMember
  },
  parameters: {
    msw: {
      handlers: [createUserHandler()]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getAllByText('john.doe.invited@example.com')).toHaveLength(2);
    });

    expect(canvas.getByText('Pending')).toBeInTheDocument();

    await waitFor(async () => {
      const menuButton = canvas.getByRole('button', { name: 'Toggle workspace member actions' });
      await userEvent.click(menuButton);
      expect(screen.getByText('Resend invite')).toBeInTheDocument();
    });
  }
};

export const RemoveMember: Story = {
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

    await waitFor(async () => {
      expect(canvas.getByText('John Doe')).toBeInTheDocument();
      const menuButton = canvas.getByRole('button', { name: 'Toggle workspace member actions' });
      await userEvent.click(menuButton);
    });

    const removeButton = screen.getByRole('button', { name: /Remove member/i });
    expect(removeButton).toBeEnabled();

    await userEvent.click(removeButton);

    await waitFor(() => {
      expect(screen.getByRole('alertdialog')).toBeInTheDocument();
    });

    const modal = screen.getByRole('alertdialog');
    const modalContent = within(modal);
    expect(modalContent.getByText(/john.doe@example.com/i)).toBeInTheDocument();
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
        createUserHandler(),
        createResendInviteHandler(mockPendingMember.inviteId, resendInviteSpy)
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(async () => {
      expect(canvas.getAllByText('john.doe.invited@example.com')).toHaveLength(2);
      const menuButton = canvas.getByRole('button', { name: 'Toggle workspace member actions' });
      await userEvent.click(menuButton);
      expect(screen.getByText('Resend invite')).toBeInTheDocument();
    });

    const resendButton = screen.getByRole('button', { name: /Resend invite/i });
    await userEvent.click(resendButton);

    await waitFor(() => {
      expect(resendInviteSpy).toHaveBeenCalledTimes(1);
      expect(screen.getByText('Invitation resent successfully')).toBeInTheDocument();
    });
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
      const menuButton = canvas.getByRole('button', { name: 'Toggle workspace member actions' });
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

export const ResendInviteFailure: Story = {
  args: {
    user: mockPendingMember
  },
  parameters: {
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        http.post(`*/invite/${mockPendingMember.inviteId}/resend`, () =>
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
      const menuButton = canvas.getByRole('button', { name: 'Toggle workspace member actions' });
      await userEvent.click(menuButton);
    });

    const resendButton = await screen.findByRole('button', { name: /Resend invite/i });
    await userEvent.click(resendButton);

    await waitFor(() => {
      expect(screen.getByText('Failed to resend invitation')).toBeInTheDocument();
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
      expect(canvas.getByText('John Doe')).toBeInTheDocument();
      const menuButton = canvas.getByRole('button', { name: 'Toggle workspace member actions' });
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
      expect(canvas.getByText('John Doe')).toBeInTheDocument();
    });

    expect(
      canvas.queryByRole('button', { name: 'Toggle workspace member actions' })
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
      const menuButton = canvas.getByRole('button', { name: 'Toggle workspace member actions' });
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
      canvas.queryByRole('button', { name: 'Toggle workspace member actions' })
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
      screen.queryByRole('button', { name: 'Toggle workspace member actions' })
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
      expect(canvas.getByText('John Doe')).toBeInTheDocument();
    });

    expect(
      screen.queryByRole('button', { name: 'Toggle workspace member actions' })
    ).not.toBeInTheDocument();
  }
};
