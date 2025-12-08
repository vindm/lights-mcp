import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor } from '@storybook/test';
import { HttpResponse, http } from 'msw';
import React, { useState } from 'react';
import { fn, within } from 'storybook/test';
import { OrganizationWorkspace } from '#/packages/api/organization';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { InviteWorkspaceSelector } from './InviteWorkspaceSelector';

const ORGANIZATION_ID = 'organization-1';

const mockWorkspaces: OrganizationWorkspace[] = [
  {
    id: 'workspace-1',
    name: 'Workspace 1',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    deletedAt: null,
    logo: null,
    website: null,
    airbyteWorkspaceId: 'airbyte-1',
    adsAccount: [],
    timezone: 'UTC',
    subscriptionType: SubscriptionType.PROFESSIONAL,
    organizationId: ORGANIZATION_ID
  },
  {
    id: 'workspace-2',
    name: 'Workspace 2',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    deletedAt: null,
    logo: null,
    website: null,
    airbyteWorkspaceId: 'airbyte-2',
    adsAccount: [],
    timezone: 'UTC',
    subscriptionType: SubscriptionType.PROFESSIONAL,
    organizationId: ORGANIZATION_ID
  },
  {
    id: 'workspace-3',
    name: 'Workspace 3',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    deletedAt: null,
    logo: null,
    website: null,
    airbyteWorkspaceId: 'airbyte-3',
    adsAccount: [],
    timezone: 'UTC',
    subscriptionType: SubscriptionType.PROFESSIONAL,
    organizationId: ORGANIZATION_ID
  }
];

const singleWorkspace: OrganizationWorkspace[] = [
  {
    id: 'workspace-1',
    name: 'Single Workspace',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    deletedAt: null,
    logo: null,
    website: null,
    airbyteWorkspaceId: 'airbyte-1',
    adsAccount: [],
    timezone: 'UTC',
    subscriptionType: SubscriptionType.PROFESSIONAL,
    organizationId: ORGANIZATION_ID
  }
];

const createWorkspacesHandler = (workspaces: OrganizationWorkspace[]) =>
  http.get('*/organizations/:organizationId/workspaces', () => HttpResponse.json(workspaces));

const createDelayedWorkspacesHandler = (workspaces: OrganizationWorkspace[], delay: number) =>
  http.get('*/organizations/:organizationId/workspaces', async () => {
    await new Promise((resolve) => setTimeout(resolve, delay));
    return HttpResponse.json(workspaces);
  });

const meta = {
  title: 'Settings/InviteWorkspaceSelector',
  component: InviteWorkspaceSelector,
  decorators: [
    (Story) => (
      <WorkspaceProvider workspaceId='workspace-1' organizationId={ORGANIZATION_ID}>
        <div className='w-[600px] p-4'>
          <Story />
        </div>
      </WorkspaceProvider>
    )
  ],
  parameters: {
    layout: 'centered',
    msw: {
      handlers: [createWorkspacesHandler(mockWorkspaces)]
    }
  },
  args: {
    value: [],
    onChange: fn(),
    disabled: false,
    isError: false
  }
} satisfies Meta<typeof InviteWorkspaceSelector>;

export default meta;

type Story = StoryObj<typeof meta>;

const loadingDelay = 500;

export const LoadingState: Story = {
  parameters: {
    msw: {
      handlers: [createDelayedWorkspacesHandler(mockWorkspaces, loadingDelay)]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    expect(
      canvas.getByRole('generic', {
        busy: true,
        name: 'Loading content'
      })
    ).toBeInTheDocument();

    const button = canvas.queryByRole('button', { name: /select workspaces/i });
    expect(button).not.toBeInTheDocument();

    await waitFor(
      () => {
        expect(canvas.getByRole('button', { name: /select workspaces/i })).toBeInTheDocument();
      },
      { timeout: loadingDelay + 200 }
    );
  }
};

export const ShowsSelectWorkspacesWhenEmpty: Story = {
  args: {
    value: []
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => {
      expect(canvas.getByText(/select workspaces/i)).toBeInTheDocument();
    });
  }
};

export const ShowsWorkspaceNameWhenOneSelected: Story = {
  args: {
    value: ['workspace-1']
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => {
      expect(canvas.getByText('Workspace 1')).toBeInTheDocument();
    });
  }
};

export const ShowsAllWorkspacesWhenAllSelected: Story = {
  args: {
    value: ['workspace-1', 'workspace-2', 'workspace-3']
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => {
      expect(canvas.getByText(/all workspaces/i)).toBeInTheDocument();
    });
  }
};

export const ShowsCountFormatWhenMultipleSelected: Story = {
  args: {
    value: ['workspace-1', 'workspace-2']
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => {
      expect(canvas.getByText(/2 workspaces/i)).toBeInTheDocument();
    });
  }
};

export const SingleWorkspaceSelectedShowsName: Story = {
  parameters: {
    msw: {
      handlers: [createWorkspacesHandler(singleWorkspace)]
    }
  },
  args: {
    value: ['workspace-1']
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => {
      expect(canvas.getByText('Single Workspace')).toBeInTheDocument();
      expect(canvas.queryByText(/all workspaces/i)).not.toBeInTheDocument();
    });
  }
};

export const SelectAllButtonSelectsAllWorkspaces: Story = {
  render: (args) => {
    const [value, setValue] = useState<string[]>([]);
    return (
      <InviteWorkspaceSelector
        {...args}
        value={value}
        onChange={(ids) => {
          setValue(ids);
          args.onChange(ids);
        }}
      />
    );
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await waitFor(async () => {
      const button = canvas.getByRole('button', { name: /select workspaces/i });
      await userEvent.click(button);
    });

    await waitFor(() => {
      const menu = screen.getByRole('menu');
      expect(menu).toBeInTheDocument();
    });

    const selectAllButton = screen.getByRole('button', { name: /select all/i });
    await userEvent.click(selectAllButton);

    await waitFor(() => {
      expect(args.onChange).toHaveBeenCalled();
      const lastCall = (args.onChange as ReturnType<typeof fn>).mock.calls[
        (args.onChange as ReturnType<typeof fn>).mock.calls.length - 1
      ];
      expect(lastCall[0]).toEqual(['workspace-1', 'workspace-2', 'workspace-3']);
    });
  }
};

export const SelectAllDisabledWhenAllSelected: Story = {
  args: {
    value: ['workspace-1', 'workspace-2', 'workspace-3']
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(async () => {
      const button = canvas.getByRole('button', { name: /all workspaces/i });
      await userEvent.click(button);
    });

    await waitFor(() => {
      const menu = screen.getByRole('menu');
      expect(menu).toBeInTheDocument();
    });

    const selectAllButton = screen.getByRole('button', { name: /select all/i });
    expect(selectAllButton).toBeDisabled();
  }
};

export const SelectAllEnabledWhenNotAllSelected: Story = {
  args: {
    value: ['workspace-1']
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(async () => {
      const button = canvas.getByRole('button', { name: /workspace 1/i });
      await userEvent.click(button);
    });

    await waitFor(() => {
      const menu = screen.getByRole('menu');
      expect(menu).toBeInTheDocument();
    });

    const selectAllButton = screen.getByRole('button', { name: /select all/i });
    expect(selectAllButton).toBeEnabled();
  }
};

export const ClearAllDisabledWhenNoneSelected: Story = {
  args: {
    value: []
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(async () => {
      const button = canvas.getByRole('button', { name: /select workspaces/i });
      await userEvent.click(button);
    });

    await waitFor(() => {
      const menu = screen.getByRole('menu');
      expect(menu).toBeInTheDocument();
    });

    const clearAllButton = screen.getByRole('button', { name: /clear all/i });
    expect(clearAllButton).toBeDisabled();
  }
};

export const ClearAllEnabledWhenOneSelected: Story = {
  args: {
    value: ['workspace-1']
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(async () => {
      const button = canvas.getByRole('button', { name: /workspace 1/i });
      await userEvent.click(button);
    });

    await waitFor(() => {
      const menu = screen.getByRole('menu');
      expect(menu).toBeInTheDocument();
    });

    const clearAllButton = screen.getByRole('button', { name: /clear all/i });
    expect(clearAllButton).toBeEnabled();
  }
};

export const DisabledPropDisablesSelect: Story = {
  args: {
    value: [],
    disabled: true
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => {
      const button = canvas.getByRole('button', { name: /select workspaces/i });
      expect(button).toBeDisabled();
    });
  }
};

export const IsErrorPropAppliesErrorStyling: Story = {
  args: {
    value: [],
    isError: true
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => {
      const button = canvas.getByRole('button', { name: /select workspaces/i });
      expect(button).toHaveClass('border-red-500');
    });
  }
};

export const SearchFiltersWorkspacesCorrectly: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(async () => {
      const button = canvas.getByRole('button', { name: /select workspaces/i });
      await userEvent.click(button);
    });

    await waitFor(() => {
      const menu = screen.getByRole('menu');
      expect(menu).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText(/search workspaces/i);
    await userEvent.type(searchInput, 'Workspace 1');

    await waitFor(() => {
      expect(screen.getByText('Workspace 1')).toBeInTheDocument();
      expect(screen.queryByText('Workspace 2')).not.toBeVisible();
      expect(screen.queryByText('Workspace 3')).not.toBeVisible();
    });

    await userEvent.clear(searchInput);
    await userEvent.type(searchInput, 'Workspace 2');

    await waitFor(() => {
      expect(screen.getByText('Workspace 2')).toBeInTheDocument();
      expect(screen.queryByText('Workspace 1')).not.toBeVisible();
      expect(screen.queryByText('Workspace 3')).not.toBeVisible();
    });
  }
};
