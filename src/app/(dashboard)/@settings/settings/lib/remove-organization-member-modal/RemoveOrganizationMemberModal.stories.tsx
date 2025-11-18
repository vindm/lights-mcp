import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor } from '@storybook/test';
import { HttpResponse, http } from 'msw';
import { fn } from 'storybook/test';
import { OrganizationMemberAccepted } from '#/packages/api/organization';
import { RemoveOrganizationMemberModal } from './RemoveOrganizationMemberModal';

const mockMember: OrganizationMemberAccepted = {
  accepted: true,
  profilePictureUrl: 'https://example.com/jane.doe.jpg',
  userId: 'user-123',
  memberId: 'member-123',
  email: 'jane.doe@example.com',
  firstName: 'Jane',
  lastName: 'Doe',
  role: 'ADMIN',
  workspaces: []
};

const meta = {
  title: 'Settings/RemoveOrganizationMemberModal',
  component: RemoveOrganizationMemberModal,
  args: {
    isOpen: true,
    member: mockMember,
    onClose: fn()
  },
  parameters: {
    layout: 'centered'
  }
} satisfies Meta<typeof RemoveOrganizationMemberModal>;

export default meta;

type Story = StoryObj<typeof meta>;

const createDeleteHandler = (spy?: ReturnType<typeof fn>) =>
  http.delete('*/organizations/null/members/:memberId', ({ params }) => {
    const memberId = params.memberId as string;
    spy?.({ memberId });
    return new HttpResponse(null, { status: 204 });
  });

export const DefaultRender: Story = {
  parameters: {
    msw: {
      handlers: [createDeleteHandler()]
    }
  },
  play: async () => {
    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: 'Remove organization member' })
      ).toBeInTheDocument();
    });

    expect(screen.getByText(/Removing this member will revoke their access/i)).toBeInTheDocument();
    expect(screen.getByText(mockMember.email)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Remove/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Cancel/i })).toBeInTheDocument();
  }
};

const deleteSpy = fn();

export const SuccessfulRemoval: Story = {
  args: {
    onClose: fn()
  },
  parameters: {
    msw: {
      handlers: [createDeleteHandler(deleteSpy)]
    }
  },
  play: async ({ args }) => {
    args.onClose.mockClear?.();
    deleteSpy.mockClear?.();

    const removeButton = await screen.findByRole('button', { name: /Remove/i });
    await userEvent.click(removeButton);

    await waitFor(() => {
      expect(deleteSpy).toHaveBeenCalledWith({ memberId: mockMember.memberId });
      expect(args.onClose).toHaveBeenCalledTimes(1);
    });
  }
};

export const RemovalLoadingState: Story = {
  args: {
    onClose: fn()
  },
  parameters: {
    msw: {
      handlers: [
        http.delete('*/organizations/null/members/:memberId', async () => {
          await new Promise((resolve) => setTimeout(resolve, 250));
          return new HttpResponse(null, { status: 204 });
        })
      ]
    }
  },
  play: async () => {
    const removeButton = await screen.findByRole('button', { name: /^Remove$/i });
    await userEvent.click(removeButton);

    await waitFor(() => {
      expect(screen.getByText('Removing...')).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByText('Remove')).toBeInTheDocument();
    });
  }
};

export const RemovalFailure: Story = {
  args: {
    onClose: fn()
  },
  parameters: {
    msw: {
      handlers: [
        http.delete('*/organizations/null/members/:memberId', () =>
          HttpResponse.json(
            { message: 'Unable to remove member' },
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

    const removeButton = await screen.findByRole('button', { name: /Remove/i });
    await userEvent.click(removeButton);

    await waitFor(() => {
      expect(screen.getByText('Failed to remove organization member.')).toBeInTheDocument();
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
      handlers: [createDeleteHandler()]
    }
  },
  play: async ({ args }) => {
    args.onClose.mockClear?.();

    const cancelButton = await screen.findByRole('button', { name: /Cancel/i });
    await userEvent.click(cancelButton);

    expect(args.onClose).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: /Remove/i })).toBeInTheDocument();
  }
};
