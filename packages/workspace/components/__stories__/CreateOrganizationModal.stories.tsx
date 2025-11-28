import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor } from '@storybook/test';
import { HttpResponse, delay, http } from 'msw';
import { fn } from 'storybook/test';
import { OrganizationType, UseReadOrganizationResponse } from '#/packages/api/organization';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import CreateOrganizationModal from '../CreateOrganizationModal';

const mockCreatedOrganization: UseReadOrganizationResponse = {
  id: 'org-new-123',
  name: 'New Organization',
  organizationType: OrganizationType.ORGANIZATION,
  subscriptionType: SubscriptionType.COMMUNITY,
  createdAt: Date.now(),
  updatedAt: Date.now()
};

const meta = {
  title: 'Components/Workspace/OrganizationModals/CreateOrganizationModal',
  component: CreateOrganizationModal,
  parameters: {
    layout: 'centered',
    msw: {
      handlers: [
        http.post('*/api/organizations', async () => {
          await delay(500);
          return HttpResponse.json(mockCreatedOrganization);
        })
      ]
    }
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: '600px', minWidth: '600px' }}>
        <Story />
      </div>
    )
  ],
  args: {
    show: true,
    setOpen: fn()
  }
} satisfies Meta<typeof CreateOrganizationModal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async () => {
    await waitFor(() => {
      expect(screen.getByText('Create organization')).toBeInTheDocument();
    });

    expect(screen.getByLabelText(/Organization name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Website/i)).toBeInTheDocument();
    expect(screen.getByText(/What's your average monthly ad spend?/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Create/i })).toBeInTheDocument();
  }
};

export const ValidationErrors: Story = {
  play: async () => {
    await waitFor(() => {
      expect(screen.getByText('Create organization')).toBeInTheDocument();
    });

    const createButton = screen.getByRole('button', { name: /Create/i });
    await userEvent.click(createButton);

    await waitFor(() => {
      expect(screen.getByText('Organization name is required')).toBeInTheDocument();
    });

    const nameInput = screen.getByLabelText(/Organization name/i);
    await userEvent.type(nameInput, 'My Company');

    const websiteInput = screen.getByLabelText(/Website/i);
    await userEvent.type(websiteInput, 'not-a-valid-url');

    await userEvent.click(createButton);

    await waitFor(() => {
      expect(screen.getByText('Please type in a valid website')).toBeInTheDocument();
    });
  }
};

export const CreateSuccess: Story = {
  args: {
    setOpen: fn()
  },
  parameters: {
    msw: {
      handlers: [
        http.post('*/api/organizations', async ({ request }) => {
          const body = (await request.json()) as {
            organization: { name: string };
            workspace: { name: string };
          };
          await delay(500);
          return HttpResponse.json({
            ...mockCreatedOrganization,
            name: body.organization.name
          });
        })
      ]
    }
  },
  play: async ({ args }) => {
    args?.setOpen?.mockClear?.();

    await waitFor(() => {
      expect(screen.getByText('Create organization')).toBeInTheDocument();
    });

    const nameInput = screen.getByLabelText(/Organization name/i);
    await userEvent.type(nameInput, 'Test Organization');

    const websiteInput = screen.getByLabelText(/Website/i);
    await userEvent.type(websiteInput, 'https://test.com');

    const selectButton = screen.getByRole('button', { name: /Please select a range/i });
    await userEvent.click(selectButton);

    const option = await screen.findByText('$50,000 - $100,000');
    await userEvent.click(option);

    const createButton = screen.getByRole('button', { name: /Create/i });
    await userEvent.click(createButton);

    await waitFor(
      () => {
        expect(args.setOpen).toHaveBeenCalledWith(false);
      },
      { timeout: 3000 }
    );
  }
};

export const CloseModal: Story = {
  args: {
    setOpen: fn()
  },
  play: async ({ args }) => {
    args?.setOpen?.mockClear?.();

    await waitFor(() => {
      expect(screen.getByText('Create organization')).toBeInTheDocument();
    });

    const closeButton = screen.getByRole('button', { name: /close/i });
    await userEvent.click(closeButton);

    await waitFor(() => {
      expect(args.setOpen).toHaveBeenCalledWith(false);
    });
  }
};
