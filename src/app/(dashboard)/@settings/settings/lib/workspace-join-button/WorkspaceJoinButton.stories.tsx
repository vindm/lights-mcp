import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor, within } from '@storybook/test';
import { HttpResponse, http } from 'msw';
import { OrganizationWorkspace } from '#/packages/api/organization';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import { WorkspaceJoinButton } from './WorkspaceJoinButton';

const WORKSPACE_ID = 'workspace-123';

const mockWorkspace: OrganizationWorkspace = {
  id: WORKSPACE_ID,
  createdAt: Date.now(),
  updatedAt: Date.now(),
  deletedAt: null,
  logo: null,
  website: 'https://example.com',
  name: 'Example Workspace',
  airbyteWorkspaceId: 'airbyte-123',
  adsAccount: [],
  timezone: 'UTC',
  subscriptionType: SubscriptionType.PROFESSIONAL,
  organizationId: 'org-123'
};

const meta = {
  title: 'Settings/WorkspaceJoinButton',
  component: WorkspaceJoinButton,
  parameters: {
    layout: 'centered'
  },
  args: {
    workspace: mockWorkspace
  }
} satisfies Meta<typeof WorkspaceJoinButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const joinButton = canvas.getByRole('button', { name: 'Join' });
    expect(joinButton).toBeInTheDocument();
    expect(joinButton).toBeEnabled();
  }
};

export const Loading: Story = {
  parameters: {
    msw: {
      handlers: [
        http.post(`*/api/workspace/${WORKSPACE_ID}/members`, async () => {
          // Add delay to capture loading state
          await new Promise((resolve) => setTimeout(resolve, 200));
          return HttpResponse.json({ success: true });
        })
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const joinButton = canvas.getByRole('button', { name: 'Join' });

    await userEvent.click(joinButton);

    await waitFor(() => {
      const loadingButton = canvas.getByRole('button', { name: 'Joining' });
      expect(loadingButton).toBeDisabled();
    });
  }
};

export const Success: Story = {
  parameters: {
    msw: {
      handlers: [
        http.post(`*/workspace/${WORKSPACE_ID}/members`, async () => {
          return HttpResponse.json({ success: true });
        })
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const joinButton = canvas.getByRole('button', { name: 'Join' });

    await userEvent.click(joinButton);

    await waitFor(() => {
      expect(canvas.getByRole('button', { name: 'Joined' })).toBeInTheDocument();
    });
  }
};

export const Failure: Story = {
  parameters: {
    msw: {
      handlers: [
        http.post(`*/workspace/${WORKSPACE_ID}/members`, async () => {
          return HttpResponse.json({ error: 'Failed to join workspace' }, { status: 500 });
        })
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const joinButton = canvas.getByRole('button', { name: 'Join' });

    await userEvent.click(joinButton);

    await waitFor(() => {
      expect(screen.getByText('Failed to join workspace')).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(canvas.getByRole('button', { name: 'Join' })).toBeInTheDocument();
      expect(canvas.getByRole('button', { name: 'Join' })).toBeEnabled();
    });
  }
};
