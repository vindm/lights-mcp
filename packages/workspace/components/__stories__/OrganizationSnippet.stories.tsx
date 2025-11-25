import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor, within } from '@storybook/test';
import { HttpResponse, http } from 'msw';
import {
  OrganizationType,
  UseReadOrganizationResponse,
  UseReadOrganizationsResponse
} from '#/packages/api/organization';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { OrganizationActionsProvider } from '../OrganizationActionsProvider';
import { OrganizationSnippet } from '../OrganizationSnippet';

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

const mockOrganizationFree: UseReadOrganizationResponse = {
  id: 'org-456',
  name: 'Startup Inc',
  organizationType: OrganizationType.ORGANIZATION,
  subscriptionType: SubscriptionType.COMMUNITY,
  createdAt: Date.now(),
  updatedAt: Date.now()
};

const mockOrganizationsList: UseReadOrganizationsResponse = [
  mockOrganization,
  mockOrganizationFree,
  {
    id: 'org-789',
    name: 'Agency Partners',
    organizationType: OrganizationType.AGENCY,
    logo: 'https://i.pravatar.cc/150?u=org789',
    subscriptionType: SubscriptionType.PROFESSIONAL,
    createdAt: Date.now(),
    updatedAt: Date.now()
  }
];

const createOrganizationHandler = (
  organizationId: string,
  organization: UseReadOrganizationResponse
) =>
  http.get(`*/organizations/${organizationId}`, () => {
    return HttpResponse.json(organization);
  });

const createOrganizationsListHandler = (organizations: UseReadOrganizationsResponse) =>
  http.get('*/organizations', () => {
    return HttpResponse.json(organizations);
  });

const meta = {
  title: 'Components/Workspace/OrganizationSnippet',
  component: OrganizationSnippet,
  parameters: {
    layout: 'padded'
  },
  decorators: [
    (Story, { parameters }) => (
      <WorkspaceProvider organizationId={parameters.organizationId || ORGANIZATION_ID}>
        <OrganizationActionsProvider>
          <div className='max-w-md'>
            <Story />
          </div>
        </OrganizationActionsProvider>
      </WorkspaceProvider>
    )
  ]
} satisfies Meta<typeof OrganizationSnippet>;

export default meta;

type Story = StoryObj<typeof meta>;

export const FreeOrganization: Story = {
  parameters: {
    organizationId: mockOrganizationFree.id,
    msw: {
      handlers: [
        createOrganizationHandler(mockOrganizationFree.id, mockOrganizationFree),
        createOrganizationsListHandler([mockOrganizationFree])
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByText('Startup Inc')).toBeInTheDocument();
    });

    expect(canvas.getByText('Free')).toBeInTheDocument();
  }
};

export const MultipleOrganizations: Story = {
  parameters: {
    organizationId: ORGANIZATION_ID,
    msw: {
      handlers: [
        createOrganizationHandler(ORGANIZATION_ID, mockOrganization),
        createOrganizationsListHandler(mockOrganizationsList)
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(() => {
      expect(canvas.getByText('Acme Corporation')).toBeInTheDocument();
    });

    const menuButton = canvas.getByRole('button');
    await userEvent.click(menuButton);

    await waitFor(() => {
      expect(screen.getByText('Switch organization')).toBeInTheDocument();
    });

    const switchButton = screen.getByRole('button', { name: /Switch organization/i });
    await userEvent.click(switchButton);

    await waitFor(() => {
      expect(screen.getByText('Startup Inc')).toBeInTheDocument();
      expect(screen.getByText('Agency Partners')).toBeInTheDocument();
    });
  }
};
