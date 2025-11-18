import { TrashIcon } from '@heroicons/react/24/outline';
import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor, within } from '@storybook/test';
import { MemberSnippetBase, MemberSnippetBaseProps } from './MemberSnippetBase';

const mockAcceptedMember: MemberSnippetBaseProps['user'] = {
  userId: 'member-001',
  email: 'alex.johnson@example.com',
  firstName: 'Alex',
  lastName: 'Johnson',
  profilePictureUrl: 'https://example.com/alex.jpg',
  accepted: true
};

const mockPendingMember: MemberSnippetBaseProps['user'] = {
  inviteId: 'invite-001',
  email: 'alex.johnson@example.com',
  accepted: false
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

export const PendingMember: Story = {
  args: {
    user: mockPendingMember
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      const nameAndEmail = canvas.getAllByText(mockPendingMember.email);
      expect(nameAndEmail.length).toBeGreaterThanOrEqual(1);
    });

    expect(canvas.getByText('Pending')).toBeInTheDocument();
  }
};

export const AcceptedMember: Story = {
  args: {
    user: {
      ...mockAcceptedMember,
      accepted: true
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByText('Alex Johnson')).toBeInTheDocument();
    });

    expect(canvas.getByText('alex.johnson@example.com')).toBeInTheDocument();
    expect(canvas.getByText('Active')).toBeInTheDocument();
  }
};

export const ActionsButtonHiddenWhenNoActions: Story = {
  args: {
    user: mockAcceptedMember,
    actions: {
      label: 'Toggle actions',
      items: []
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.queryByRole('button', { name: 'Toggle actions' })).not.toBeInTheDocument();
    });
  }
};

export const WithRoleAndWorkspaces: Story = {
  args: {
    user: mockAcceptedMember,
    renderRole: () => <span className='text-xs font-medium'>Team member</span>,
    renderWorkspaces: () => <span className='text-xs'>2 workspaces</span>
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByText('Team member')).toBeInTheDocument();
    });

    expect(canvas.getByText('Team member')).toBeInTheDocument();
    expect(canvas.getByText('2 workspaces')).toBeInTheDocument();
  }
};

export const WithActions: Story = {
  args: {
    user: mockPendingMember,
    actions: {
      label: 'Toggle actions',
      items: [{ id: 'remove-member', label: 'Remove member', icon: TrashIcon }]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(async () => {
      const menuButton = canvas.getByRole('button', { name: 'Toggle actions' });
      await userEvent.click(menuButton);
    });

    await waitFor(() => {
      expect(screen.getByText('Remove member')).toBeInTheDocument();
    });

    const removeButton = screen.getByRole('button', { name: /Remove member/i });
    expect(removeButton).toBeEnabled();
  }
};

export const LongFieldsAreTruncated: Story = {
  args: {
    user: {
      ...mockAcceptedMember,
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
