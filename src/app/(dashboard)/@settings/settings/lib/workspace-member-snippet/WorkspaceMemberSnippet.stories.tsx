import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor, within } from '@storybook/test';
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

const createResendInviteMutationHandler = () =>
  http.post('*/invite/*/resend', () => {
    return HttpResponse.json({ success: true });
  });

const mockWorkspaceMember: WorkspaceMember = {
  userId: 'user-456',
  email: 'john.doe@example.com',
  firstName: 'John',
  lastName: 'Doe',
  role: 'ADMIN',
  accepted: true,
  memberId: 'member-123'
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

export const LoadingState: Story = {
  args: {
    isLoading: true
  },
  parameters: {
    msw: {
      handlers: [createUserHandler()]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const loadingElements = canvas.getAllByRole('generic', {
      busy: true,
      name: 'Loading content'
    });

    expect(loadingElements.length).toBe(6);
  }
};

export const RegularMember: Story = {
  args: {
    user: mockWorkspaceMember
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

    expect(canvas.getByText('Active')).toBeInTheDocument();

    const menuButton = canvas.getByRole('button', { name: 'Toggle workspace member actions' });
    expect(menuButton).toBeInTheDocument();
  }
};

export const InvitedPendingMember: Story = {
  args: {
    user: {
      ...mockWorkspaceMember,
      inviteId: 'invite-789',
      accepted: false
    }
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

    expect(canvas.getByText('Pending')).toBeInTheDocument();
  }
};

export const RemoveMemberAction: Story = {
  args: {
    user: mockWorkspaceMember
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

    const menuButton = canvas.getByRole('button', { name: 'Toggle workspace member actions' });
    await userEvent.click(menuButton);

    await waitFor(() => {
      expect(screen.getByText('Remove user')).toBeInTheDocument();
    });

    const removeButton = screen.getByRole('button', { name: /Remove user/i });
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

export const ResendInviteAction: Story = {
  args: {
    user: {
      ...mockWorkspaceMember,
      inviteId: 'invite-789',
      accepted: false
    }
  },
  parameters: {
    msw: {
      handlers: [createUserHandler(), createResendInviteMutationHandler()]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByText('John Doe')).toBeInTheDocument();
    });

    expect(canvas.getByText('Pending')).toBeInTheDocument();

    const menuButton = canvas.getByRole('button', { name: 'Toggle workspace member actions' });
    await userEvent.click(menuButton);

    await waitFor(() => {
      expect(screen.getByText('Resend invite')).toBeInTheDocument();
    });

    const resendButton = screen.getByRole('button', { name: /Resend invite/i });
    expect(resendButton).toBeEnabled();
  }
};

export const LongEmailAndName: Story = {
  args: {
    user: {
      ...mockWorkspaceMember,
      firstName: 'VeryLongFirstNameThatShouldTruncate',
      lastName: 'VeryLongLastNameThatShouldAlsoTruncate',
      email: 'verylongemailaddressthatshoulddefinitelytruncate@anextremelylong-domain.com'
    }
  },
  parameters: {
    msw: {
      handlers: [createUserHandler()]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(
        canvas.getByText(
          'VeryLongFirstNameThatShouldTruncate VeryLongLastNameThatShouldAlsoTruncate'
        )
      ).toBeInTheDocument();
    });

    expect(
      canvas.getByText(
        'verylongemailaddressthatshoulddefinitelytruncate@anextremelylong-domain.com'
      )
    ).toBeInTheDocument();

    // checking the class to ensure truncated text isn't idea, but can't think of any other cheap way to do this
    const nameElement = canvas.getByText(
      'VeryLongFirstNameThatShouldTruncate VeryLongLastNameThatShouldAlsoTruncate'
    );
    expect(nameElement).toHaveClass('truncate');
    const emailElement = canvas.getByText(
      'verylongemailaddressthatshoulddefinitelytruncate@anextremelylong-domain.com'
    );
    expect(emailElement).toHaveClass('truncate');
  }
};
