import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor } from '@storybook/test';
import { HttpResponse, delay, http } from 'msw';
import { fn } from 'storybook/test';
import {
  OrganizationType,
  UseReadOrganizationResponse,
  UseReadOrganizationsResponse
} from '#/packages/api/organization';
import { OrganizationMember } from '#/packages/api/organization/api-organization-member';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { DeleteOrganizationModal } from '../DeleteOrganizationModal';

const ORGANIZATION_ID = 'org-123';

const mockOrganization: UseReadOrganizationResponse = {
  id: ORGANIZATION_ID,
  name: 'Acme Corporation',
  organizationType: OrganizationType.ORGANIZATION,
  logo: 'https://i.pravatar.cc/150?u=org123',
  subscriptionType: SubscriptionType.PROFESSIONAL,
  createdAt: Date.now(),
  updatedAt: Date.now()
};

const mockSecondOrganization: UseReadOrganizationResponse = {
  id: 'org-789',
  name: 'Tech Startup',
  organizationType: OrganizationType.ORGANIZATION,
  subscriptionType: SubscriptionType.COMMUNITY,
  createdAt: Date.now(),
  updatedAt: Date.now()
};

const mockOrganizationsList: UseReadOrganizationsResponse = [
  mockOrganization,
  mockSecondOrganization
];

const mockWorkspaces = [
  {
    id: 'workspace-1',
    name: 'Main Workspace',
    organizationId: ORGANIZATION_ID,
    createdAt: Date.now(),
    updatedAt: Date.now()
  },
  {
    id: 'workspace-2',
    name: 'Test Workspace',
    organizationId: ORGANIZATION_ID,
    createdAt: Date.now(),
    updatedAt: Date.now()
  }
] as Workspace[];

const mockMembers: OrganizationMember[] = [
  {
    accepted: true,
    email: 'admin@example.com',
    firstName: 'Admin',
    lastName: 'User',
    profilePictureUrl: 'https://i.pravatar.cc/150?u=admin',
    userId: 'user-1',
    memberId: 'member-1',
    role: 'ADMIN',
    workspaces: []
  },
  {
    accepted: true,
    email: 'member@example.com',
    firstName: 'Member',
    lastName: 'User',
    profilePictureUrl: 'https://i.pravatar.cc/150?u=member',
    userId: 'user-2',
    memberId: 'member-2',
    role: 'USER',
    workspaces: []
  }
];

const meta = {
  title: 'Components/Workspace/OrganizationModals/DeleteOrganizationModal',
  component: DeleteOrganizationModal,
  parameters: {
    layout: 'centered',
    msw: {
      handlers: [
        http.get('*/api/organizations/:organizationId', () => {
          return HttpResponse.json(mockOrganization);
        }),
        http.get('*/api/organizations', () => {
          return HttpResponse.json(mockOrganizationsList);
        }),
        http.get('*/api/organizations/:organizationId/workspaces', () => {
          return HttpResponse.json(mockWorkspaces);
        }),
        http.get('*/api/organizations/:organizationId/members', () => {
          return HttpResponse.json(mockMembers);
        }),
        http.get('*/api/workspace/:workspaceId', ({ params }) => {
          const workspace = mockWorkspaces.find((w) => w.id === params.workspaceId);
          return HttpResponse.json(workspace || null);
        })
      ]
    }
  },
  decorators: [
    (Story) => (
      <WorkspaceProvider organizationId={ORGANIZATION_ID}>
        <div style={{ minHeight: '600px', minWidth: '700px' }}>
          <Story />
        </div>
      </WorkspaceProvider>
    )
  ],
  args: {
    show: true,
    setOpen: fn()
  }
} satisfies Meta<typeof DeleteOrganizationModal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async () => {
    await waitFor(() => {
      expect(screen.getByText('Delete organization permanently?')).toBeInTheDocument();
    });

    expect(screen.getByText(/This action cannot be undone/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Acme Corporation')).toBeInTheDocument();
      expect(screen.getByText(/2 workspaces/i)).toBeInTheDocument();
      expect(screen.getByText(/2 members/i)).toBeInTheDocument();
    });

    expect(screen.getByRole('button', { name: /Cancel/i })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Permanently delete organization/i })
    ).toBeInTheDocument();
  }
};

export const Validation: Story = {
  play: async () => {
    await waitFor(() => {
      expect(screen.getByText('Delete organization permanently?')).toBeInTheDocument();
    });

    const deleteButton = screen.getByRole('button', {
      name: /Permanently delete organization/i
    });
    expect(deleteButton).toBeDisabled();

    const confirmInput = screen.getByPlaceholderText(/Enter organization name to confirm/i);
    await userEvent.type(confirmInput, 'Wrong Name');

    await waitFor(() => {
      expect(screen.getByText('Organization name does not match')).toBeInTheDocument();
    });
    expect(deleteButton).toBeDisabled();

    await userEvent.clear(confirmInput);
    await userEvent.type(confirmInput, 'Acme Corporation');

    await waitFor(() => {
      expect(deleteButton).not.toBeDisabled();
    });
  }
};

export const DeleteSuccess: Story = {
  args: {
    setOpen: fn()
  },
  parameters: {
    msw: {
      handlers: [
        http.get('*/api/organizations/:organizationId', () => {
          return HttpResponse.json(mockOrganization);
        }),
        http.get('*/api/organizations', () => {
          return HttpResponse.json(mockOrganizationsList);
        }),
        http.get('*/api/organizations/:organizationId/workspaces', () => {
          return HttpResponse.json(mockWorkspaces);
        }),
        http.get('*/api/organizations/:organizationId/members', () => {
          return HttpResponse.json(mockMembers);
        }),
        http.get('*/api/workspace/:workspaceId', ({ params }) => {
          const workspace = mockWorkspaces.find((w) => w.id === params.workspaceId);
          return HttpResponse.json(workspace || null);
        }),
        http.delete('*/api/organizations/:organizationId', async () => {
          await delay(500);
          return HttpResponse.json({});
        }),
        http.get('*/api/organizations/org-789/workspaces', () => {
          return HttpResponse.json([
            {
              id: 'workspace-3',
              name: 'Backup Workspace',
              organizationId: 'org-789'
            }
          ]);
        })
      ]
    }
  },
  play: async ({ args }) => {
    args?.setOpen?.mockClear?.();

    await waitFor(() => {
      expect(screen.getByText('Delete organization permanently?')).toBeInTheDocument();
    });

    const confirmInput = screen.getByPlaceholderText(/Enter organization name to confirm/i);
    await userEvent.type(confirmInput, 'Acme Corporation');

    const deleteButton = screen.getByRole('button', {
      name: /Permanently delete organization/i
    });

    await waitFor(() => {
      expect(deleteButton).not.toBeDisabled();
    });

    await userEvent.click(deleteButton);

    await waitFor(() => {
      expect(screen.getByText('Deleting...')).toBeInTheDocument();
    });

    await waitFor(
      () => {
        expect(args.setOpen).toHaveBeenCalledWith(false);
      },
      { timeout: 3000 }
    );
  }
};

export const Cancel: Story = {
  args: {
    setOpen: fn()
  },
  play: async ({ args }) => {
    args?.setOpen?.mockClear?.();

    await waitFor(() => {
      expect(screen.getByText('Delete organization permanently?')).toBeInTheDocument();
    });

    const cancelButton = screen.getByRole('button', { name: /Cancel/i });
    await userEvent.click(cancelButton);

    await waitFor(() => {
      expect(args.setOpen).toHaveBeenCalledWith(false);
    });
  }
};
