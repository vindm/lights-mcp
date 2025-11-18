import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor } from '@storybook/test';
import { HttpResponse, http } from 'msw';
import { fn } from 'storybook/test';
import { OrganizationMemberPending } from '#/packages/api/organization';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { RevokeOrganizationInviteModal } from './RevokeOrganizationInviteModal';

const mockPendingMember: OrganizationMemberPending = {
  accepted: false,
  inviteId: 'invite-1',
  email: 'jane.doe@example.com',
  role: 'ADMIN',
  workspaces: []
};

const meta = {
  title: 'Settings/RevokeOrganizationInviteModal',
  component: RevokeOrganizationInviteModal,
  decorators: [
    (Story) => (
      <WorkspaceProvider workspaceId='workspace-1' organizationId='organization-1'>
        <Story />
      </WorkspaceProvider>
    )
  ],
  args: {
    isOpen: true,
    member: mockPendingMember,
    onClose: fn()
  },
  parameters: {
    layout: 'centered'
  }
} satisfies Meta<typeof RevokeOrganizationInviteModal>;

export default meta;

type Story = StoryObj<typeof meta>;

const createRevokeHandler = (inviteId: string, spy?: ReturnType<typeof fn>) =>
  http.delete(`*/organizations/:organizationId/invites/${inviteId}`, async () => {
    spy?.();
    return new HttpResponse(null, { status: 204 });
  });

export const DefaultRender: Story = {
  parameters: {
    msw: {
      handlers: [createRevokeHandler(mockPendingMember.inviteId)]
    }
  },
  play: async () => {
    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: 'Revoke organization invite' })
      ).toBeInTheDocument();
    });

    expect(screen.getByText(/Revoking this invite will prevent this person/i)).toBeInTheDocument();
    expect(screen.getByText(mockPendingMember.email)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Revoke/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Cancel/i })).toBeInTheDocument();
  }
};

const revokeSpy = fn();

export const SuccessfulRevoke: Story = {
  args: {
    onClose: fn()
  },
  parameters: {
    msw: {
      handlers: [createRevokeHandler(mockPendingMember.inviteId, revokeSpy)]
    }
  },
  play: async ({ args }) => {
    args.onClose.mockClear?.();
    revokeSpy.mockClear?.();

    const revokeButton = await screen.findByRole('button', { name: /Revoke/i });
    await userEvent.click(revokeButton);

    await waitFor(() => {
      expect(revokeSpy).toHaveBeenCalledTimes(1);
      expect(args.onClose).toHaveBeenCalledTimes(1);
    });
  }
};

export const RevokeLoadingState: Story = {
  args: {
    onClose: fn()
  },
  parameters: {
    msw: {
      handlers: [
        http.delete(
          `*/organizations/:organizationId/invites/${mockPendingMember.inviteId}`,
          async () => {
            await new Promise((resolve) => setTimeout(resolve, 250));
            return new HttpResponse(null, { status: 204 });
          }
        )
      ]
    }
  },
  play: async () => {
    const revokeButton = await screen.findByRole('button', { name: /^Revoke$/i });
    await userEvent.click(revokeButton);

    await waitFor(() => {
      expect(screen.getByText('Revoking...')).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByText('Revoke')).toBeInTheDocument();
    });
  }
};

export const RevokeFailure: Story = {
  args: {
    onClose: fn()
  },
  parameters: {
    msw: {
      handlers: [
        http.delete(`*/organizations/:organizationId/invites/${mockPendingMember.inviteId}`, () =>
          HttpResponse.json(
            { message: 'Unable to revoke invite' },
            {
              status: 500,
              statusText: 'Internal Server Error'
            }
          )
        )
      ]
    }
  },
  play: async ({ args }) => {
    args.onClose.mockClear?.();

    const revokeButton = await screen.findByRole('button', { name: /Revoke/i });
    await userEvent.click(revokeButton);

    await waitFor(() => {
      expect(screen.getByText('Failed to revoke organization invite.')).toBeInTheDocument();
    });

    expect(args.onClose).not.toHaveBeenCalled();
  }
};

export const CancelAction: Story = {
  args: {
    onClose: fn()
  },
  parameters: {
    msw: {
      handlers: [createRevokeHandler(mockPendingMember.inviteId)]
    }
  },
  play: async ({ args }) => {
    args.onClose.mockClear?.();

    const cancelButton = await screen.findByRole('button', { name: /Cancel/i });
    await userEvent.click(cancelButton);

    expect(args.onClose).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: /Revoke/i })).toBeInTheDocument();
  }
};
