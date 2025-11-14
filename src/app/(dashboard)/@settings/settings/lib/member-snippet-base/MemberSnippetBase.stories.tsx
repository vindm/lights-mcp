import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor, within } from '@storybook/test';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { MemberSnippetBase } from './MemberSnippetBase';

const mockMember: WorkspaceMember = {
  userId: 'member-001',
  email: 'alex.johnson@example.com',
  firstName: 'Alex',
  lastName: 'Johnson',
  role: 'USER',
  accepted: true
};

const meta = {
  title: 'Settings/MemberSnippetBase',
  component: MemberSnippetBase,
  parameters: {
    layout: 'centered'
  }
} satisfies Meta<typeof MemberSnippetBase>;

export default meta;

type Story = StoryObj<typeof meta>;

export const LoadingState: Story = {
  args: {
    isLoading: true
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const loadingElements = canvas.getAllByRole('generic', {
      busy: true,
      name: 'Loading content'
    });

    expect(loadingElements.length).toBe(7);
  }
};

export const ActiveMember: Story = {
  args: {
    user: mockMember,
    currentUserId: 'current-user-123',
    renderRole: () => <span className='text-xs font-medium'>Team member</span>,
    renderWorkspaces: () => <span className='text-xs'>2 workspaces</span>
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByText('Alex Johnson')).toBeInTheDocument();
    });

    expect(canvas.getByText('alex.johnson@example.com')).toBeInTheDocument();
    expect(canvas.getByText('Active')).toBeInTheDocument();
    expect(canvas.getByText('Team member')).toBeInTheDocument();
    expect(canvas.getByText('2 workspaces')).toBeInTheDocument();

    const menuButton = canvas.getByRole('button', { name: 'Toggle workspace member actions' });
    expect(menuButton).toBeInTheDocument();
  }
};

export const PendingMemberShowsResendInvite: Story = {
  args: {
    user: {
      ...mockMember,
      inviteId: 'invite-123',
      accepted: false
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByText('Alex Johnson')).toBeInTheDocument();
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

export const LongFieldsAreTruncated: Story = {
  args: {
    user: {
      ...mockMember,
      firstName: 'VeryLongFirstNameThatShouldTruncate',
      lastName: 'VeryLongLastNameThatShouldAlsoTruncate',
      email: 'verylongemailaddressthatshoulddefinitelytruncate@anextremelylong-domain.com'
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
