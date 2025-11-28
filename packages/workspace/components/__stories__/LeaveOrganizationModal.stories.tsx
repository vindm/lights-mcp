import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor } from '@storybook/test';
import { HttpResponse, delay, http } from 'msw';
import { fn } from 'storybook/test';
import {
  OrganizationType,
  UseReadOrganizationResponse,
  UseReadOrganizationsResponse
} from '#/packages/api/organization';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { LeaveOrganizationModal } from '../LeaveOrganizationModal';

const ORGANIZATION_ID = 'org-123';
const USER_ID = 'user-456';

const mockUser: IUserInfo = {
  user: {
    id: USER_ID,
    email: 'john.doe@example.com',
    firstName: 'John',
    lastName: 'Doe',
    role: 'USER',
    lastLogin: Date.now(),
    createdAt: Date.now(),
    updatedAt: Date.now()
  }
};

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

const meta = {
  title: 'Components/Workspace/OrganizationModals/LeaveOrganizationModal',
  component: LeaveOrganizationModal,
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
        http.get('*/api/user/me', () => {
          return HttpResponse.json(mockUser);
        })
      ]
    }
  },
  decorators: [
    (Story) => (
      <WorkspaceProvider organizationId={ORGANIZATION_ID}>
        <div style={{ minHeight: '400px', minWidth: '600px' }}>
          <Story />
        </div>
      </WorkspaceProvider>
    )
  ],
  args: {
    show: true,
    setOpen: fn()
  }
} satisfies Meta<typeof LeaveOrganizationModal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async () => {
    await waitFor(() => {
      expect(screen.getByText('Do you want to leave this organization?')).toBeInTheDocument();
    });

    expect(
      screen.getByText((content, element) => {
        const hasText = element?.textContent?.includes('lose access to all workspaces') ?? false;
        const isRightElement = element?.tagName.toLowerCase() === 'p';
        return hasText && isRightElement;
      })
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Cancel/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Leave/i })).toBeInTheDocument();
  }
};

export const LeaveSuccess: Story = {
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
        http.get('*/api/user/me', () => {
          return HttpResponse.json(mockUser);
        }),
        http.delete('*/organizations/:organizationId/members/:memberId', async () => {
          await delay(500);
          return HttpResponse.json({});
        }),
        http.get('*/organizations/org-789/workspaces', () => {
          return HttpResponse.json([
            {
              id: 'workspace-1',
              name: 'Main Workspace',
              organizationId: 'org-789',
              createdAt: Date.now(),
              updatedAt: Date.now()
            }
          ]);
        }),
        http.get('*/api/workspace/:workspaceId', ({ params }) => {
          if (params.workspaceId === 'workspace-1') {
            return HttpResponse.json({
              id: 'workspace-1',
              name: 'Main Workspace',
              organizationId: 'org-789',
              createdAt: Date.now(),
              updatedAt: Date.now()
            });
          }
          return HttpResponse.json(null);
        })
      ]
    }
  },
  play: async ({ args }) => {
    args?.setOpen?.mockClear?.();

    await waitFor(() => {
      expect(screen.getByText('Do you want to leave this organization?')).toBeInTheDocument();
    });

    await new Promise((resolve) => setTimeout(resolve, 1000));

    const leaveButton = screen.getByRole('button', { name: /^Leave$/i });
    await userEvent.click(leaveButton);

    await waitFor(
      () => {
        expect(args.setOpen).toHaveBeenCalledWith(false);
      },
      { timeout: 5000 }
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
      expect(screen.getByText('Do you want to leave this organization?')).toBeInTheDocument();
    });

    const cancelButton = screen.getByRole('button', { name: /Cancel/i });
    await userEvent.click(cancelButton);

    await waitFor(() => {
      expect(args.setOpen).toHaveBeenCalledWith(false);
    });
  }
};
