import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor, within } from '@storybook/test';
import { HttpResponse, http } from 'msw';
import { OrganizationMember } from '#/packages/api/organization';
import { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { OrganizationMemberSnippet } from './OrganizationMemberSnippet';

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

const mockOrganizationMember: OrganizationMember = {
  userId: 'user-789',
  email: 'jane.smith@example.com',
  firstName: 'Jane',
  lastName: 'Smith',
  role: 'ADMIN',
  accepted: true,
  workspaces: [
    { id: 'workspace-1', name: 'Workspace Alpha' },
    { id: 'workspace-2', name: 'Workspace Beta' }
  ]
};

const meta = {
  title: 'Settings/OrganizationMemberSnippet',
  component: OrganizationMemberSnippet,
  parameters: {
    layout: 'centered'
  }
} satisfies Meta<typeof OrganizationMemberSnippet>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ActiveOrganizationMember: Story = {
  args: {
    user: mockOrganizationMember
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

    const roleButton = canvas.getByRole('button', { name: 'Select role' });
    expect(roleButton).toHaveTextContent('Admin');
  }
};

export const PendingOrganizationMember: Story = {
  args: {
    user: {
      ...mockOrganizationMember,
      inviteId: 'invite-456',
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
      expect(canvas.getByText('Jane Smith')).toBeInTheDocument();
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
