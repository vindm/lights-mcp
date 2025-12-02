import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor, within } from '@storybook/test';
import { HttpResponse, http } from 'msw';
import { ContentItemActionsProvider } from '#/packages/content-item/components/ContentItemActionsProvider';
import {
  Subscriber,
  SubscriberStatus,
  SubscriptionType
} from '#/packages/subscription/types/Checkout';
import { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { WorkspaceWithMembers } from '#/packages/workspace/types/Workspace';
import { WorkspaceInvite } from '#/packages/workspace/types/WorkspaceInvite';
import { UserProvider } from '#/src/libs/session/user/UserProvider';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { mockWorkspaceData } from '#/src/utils/test-utils/mocks/mockWorkspaceData';
import WorkspacesPage from './page';

const WORKSPACE_ID = 'test-workspace-id';
const USER_ID = 'user-1';
const ORGANIZATION_ID = 'org-1';

const createOrganizationWorkspacesHandler = (workspaces: WorkspaceWithMembers[]) =>
  http.get(`*/organizations/${ORGANIZATION_ID}/workspaces?include_members=true`, () => {
    return HttpResponse.json<WorkspaceWithMembers[]>(workspaces);
  });

const createWorkspaceHandler = (workspace: Record<string, unknown>) =>
  http.get(`*/workspace/${WORKSPACE_ID}`, () => {
    return HttpResponse.json({ ...mockWorkspaceData, ...workspace, id: WORKSPACE_ID });
  });

const createUserHandler = () =>
  http.get('*/user/me', () => {
    return HttpResponse.json<IUserInfo>({
      user: {
        id: USER_ID,
        email: 'test@example.com',
        firstName: 'firstname',
        lastName: 'lastname',
        role: 'ADMIN',
        createdAt: Date.now(),
        updatedAt: Date.now(),
        lastLogin: Date.now()
      }
    });
  });

const createWorkspacesHandler = (workspaces: WorkspaceWithMembers[]) =>
  http.get('*/workspace?include_members=true', () => {
    return HttpResponse.json<WorkspaceWithMembers[]>(workspaces);
  });

const createPendingWorkspacesHandler = (workspaces: Partial<WorkspaceInvite>[] = []) =>
  http.get('*/invite/pending', () => {
    return HttpResponse.json<Partial<WorkspaceInvite>[]>(workspaces);
  });

const createSubscriberHandler = (workspaceId: string, subscriptionData: Partial<Subscriber>) =>
  http.get(`*/subscriber/${workspaceId}`, () => {
    return HttpResponse.json<Subscriber>({
      id: 'sub-1',
      workspaceUuid: workspaceId,
      status: subscriptionData.status || SubscriberStatus.FREE,
      type: subscriptionData.type || SubscriptionType.COMMUNITY,
      flags: subscriptionData.flags || {
        contentItemReportsLeft: 1,
        aiDimension: false,
        multiAccount: false,
        contentItemsCreation: true
      },
      invoiceDateStart: '2024-01-01',
      invoiceDateEnd: '2024-02-01',
      currentAdsSpent: 0,
      subscriptionOwnerId: USER_ID,
      stripeCustomerId: 'cus_test',
      stripeSubscriptionId: 'sub_test',
      ...subscriptionData
    });
  });

const mockWorkspace: WorkspaceWithMembers = {
  id: 'workspace-1',
  name: 'Test Workspace',
  createdAt: Date.now(),
  updatedAt: Date.now(),
  deletedAt: null,
  logo: null,
  website: 'https://example.com',
  airbyteWorkspaceId: 'airbyte-1',
  adsAccount: [],
  timezone: 'UTC',
  subscriptionType: SubscriptionType.COMMUNITY,
  organizationId: ORGANIZATION_ID,
  members: []
};

const StoryWrapper = ({ children }: { children: React.ReactNode }) => (
  <UserProvider userId={USER_ID}>
    <WorkspaceProvider workspaceId={WORKSPACE_ID} organizationId={ORGANIZATION_ID}>
      <ContentItemActionsProvider>
        <div className='w-full h-screen bg-white'>{children}</div>
      </ContentItemActionsProvider>
    </WorkspaceProvider>
  </UserProvider>
);

const meta = {
  title: 'Pages/Settings/Workspaces',
  component: WorkspacesPage,
  decorators: [(Story) => <StoryWrapper>{<Story />}</StoryWrapper>],
  parameters: {
    layout: 'fullscreen',
    nextjs: {
      navigation: {}
    }
  }
} satisfies Meta<typeof WorkspacesPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const FreeSubscriptionWithZeroWorkspaces: Story = {
  parameters: {
    msw: {
      handlers: [
        createWorkspaceHandler({ organizationId: ORGANIZATION_ID }),
        createOrganizationWorkspacesHandler([]),
        createUserHandler(),
        createWorkspacesHandler([]),
        createPendingWorkspacesHandler([]),
        createSubscriberHandler(WORKSPACE_ID, {
          status: SubscriberStatus.FREE,
          type: SubscriptionType.COMMUNITY
        })
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByTestId('workspaces-page')).toBeInTheDocument();
    });

    const addButton = canvas.getByRole('button', { name: 'Add workspace' });
    expect(addButton).toBeInTheDocument();

    await waitFor(() => {
      expect(addButton).toBeEnabled();
    });

    await userEvent.click(addButton);

    await waitFor(() => {
      expect(screen.getByText('Create workspace')).toBeInTheDocument();
    });

    expect(screen.queryByText('Try Superads Professional for free')).not.toBeInTheDocument();
  }
};

export const FreeSubscriptionWithOneWorkspace: Story = {
  parameters: {
    msw: {
      handlers: [
        createWorkspaceHandler({ organizationId: ORGANIZATION_ID }),
        createUserHandler(),
        createWorkspacesHandler([mockWorkspace]),
        createOrganizationWorkspacesHandler([mockWorkspace]),
        createPendingWorkspacesHandler([]),
        createSubscriberHandler(WORKSPACE_ID, {
          status: SubscriberStatus.FREE,
          type: SubscriptionType.COMMUNITY
        })
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByTestId('workspaces-page')).toBeInTheDocument();
    });

    const addButton = canvas.getByRole('button', { name: 'Add workspace' });
    expect(addButton).toBeInTheDocument();

    await waitFor(() => {
      expect(addButton).toBeEnabled();
    });

    await userEvent.click(addButton);

    await waitFor(() => {
      expect(screen.getByText('Try Superads Professional for free')).toBeInTheDocument();
    });

    expect(screen.queryByText('Create workspace')).not.toBeInTheDocument();
  }
};

export const PaidSubscriptionWithMultipleWorkspaces: Story = {
  parameters: {
    msw: {
      handlers: [
        createWorkspaceHandler({ organizationId: ORGANIZATION_ID }),
        createOrganizationWorkspacesHandler([mockWorkspace]),
        createUserHandler(),
        createWorkspacesHandler([
          mockWorkspace,
          { ...mockWorkspace, id: 'workspace-2', name: 'Test Workspace 2' }
        ]),
        createPendingWorkspacesHandler([]),
        createSubscriberHandler(WORKSPACE_ID, {
          status: SubscriberStatus.ACTIVE,
          type: SubscriptionType.PROFESSIONAL
        })
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByTestId('workspaces-page')).toBeInTheDocument();
    });

    const addButton = canvas.getByRole('button', { name: 'Add workspace' });
    expect(addButton).toBeInTheDocument();

    await waitFor(() => {
      expect(addButton).toBeEnabled();
    });

    await userEvent.click(addButton);

    await waitFor(() => {
      expect(screen.getByText('Create workspace')).toBeInTheDocument();
    });

    expect(screen.queryByText('Try Superads Professional for free')).not.toBeInTheDocument();
  }
};

export const LoadingState: Story = {
  parameters: {
    msw: {
      handlers: [
        createWorkspaceHandler({ organizationId: ORGANIZATION_ID }),
        createUserHandler(),
        http.get('*/workspace?include_members=true', async () => {
          // Add delay to simulate loading
          await new Promise((resolve) => setTimeout(resolve, 200));
          return HttpResponse.json<WorkspaceWithMembers[]>([]);
        }),
        createPendingWorkspacesHandler([]),
        createSubscriberHandler(WORKSPACE_ID, {
          status: SubscriberStatus.FREE,
          type: SubscriptionType.COMMUNITY
        })
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByRole('heading', { name: 'Workspaces' })).toBeInTheDocument();
    });

    const addButton = canvas.getByRole('button', { name: 'Add workspace' });

    expect(addButton).toBeDisabled();

    expect(canvas.queryByText(/Test Workspace/i)).not.toBeInTheDocument();
  }
};

const ORG_WORKSPACES_DELAY = 1000;

export const AddWorkspaceDisabledWhileLoading: Story = {
  parameters: {
    msw: {
      handlers: [
        createWorkspaceHandler({ organizationId: ORGANIZATION_ID }),
        createUserHandler(),
        http.get(`*/organizations/${ORGANIZATION_ID}/workspaces*`, async () => {
          // Add delay to simulate slow API response
          await new Promise((resolve) => setTimeout(resolve, ORG_WORKSPACES_DELAY));
          return HttpResponse.json<WorkspaceWithMembers[]>([]);
        }),
        createPendingWorkspacesHandler([]),
        createSubscriberHandler(WORKSPACE_ID, {
          status: SubscriberStatus.FREE,
          type: SubscriptionType.COMMUNITY
        })
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByRole('heading', { name: 'Workspaces' })).toBeInTheDocument();
    });

    const addButton = canvas.getByRole('button', { name: 'Add workspace' });
    expect(addButton).toBeInTheDocument();

    expect(addButton).toBeDisabled();

    await waitFor(
      () => {
        expect(addButton).toBeEnabled();
      },
      { timeout: ORG_WORKSPACES_DELAY + 200 }
    );
  }
};
