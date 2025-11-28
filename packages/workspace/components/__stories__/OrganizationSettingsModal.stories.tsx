import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor } from '@storybook/test';
import { HttpResponse, delay, http } from 'msw';
import { fn } from 'storybook/test';
import { OrganizationType, UseReadOrganizationResponse } from '#/packages/api/organization';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { OrganizationSettingsModal } from '../OrganizationSettingsModal';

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

const meta = {
  title: 'Components/Workspace/OrganizationModals/OrganizationSettingsModal',
  component: OrganizationSettingsModal,
  parameters: {
    layout: 'centered',
    msw: {
      handlers: [
        http.get('*/api/organizations/:organizationId', () => {
          return HttpResponse.json(mockOrganization);
        })
      ]
    }
  },
  decorators: [
    (Story) => (
      <WorkspaceProvider organizationId={ORGANIZATION_ID}>
        <div style={{ minHeight: '500px', minWidth: '600px' }}>
          <Story />
        </div>
      </WorkspaceProvider>
    )
  ],
  args: {
    show: true,
    setOpen: fn()
  }
} satisfies Meta<typeof OrganizationSettingsModal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async () => {
    await waitFor(() => {
      expect(screen.getByText('Organization settings')).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByLabelText(/Name/i)).toHaveValue('Acme Corporation');
    });

    expect(screen.getByRole('button', { name: /Cancel/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Save changes/i })).toBeInTheDocument();

    const logoImg = screen.getByAltText('Organization logo preview');
    expect(logoImg).toBeInTheDocument();
    expect(logoImg).toHaveAttribute('src', expect.stringContaining('org123'));
  }
};

export const UpdateSuccess: Story = {
  args: {
    setOpen: fn()
  },
  parameters: {
    msw: {
      handlers: [
        http.get('*/api/organizations/:organizationId', () => {
          return HttpResponse.json(mockOrganization);
        }),
        http.patch('*/api/organizations/:organizationId', async () => {
          await delay(500);
          return HttpResponse.json({
            ...mockOrganization,
            name: 'New Organization Name'
          });
        }),
        http.post('*/api/organizations/:organizationId/logo', async () => {
          await delay(500);
          return HttpResponse.json({
            ...mockOrganization,
            logo: 'https://i.pravatar.cc/150?u=newlogo'
          });
        })
      ]
    }
  },
  play: async ({ args }) => {
    args?.setOpen?.mockClear?.();

    await waitFor(() => {
      expect(screen.getByLabelText(/Name/i)).toBeInTheDocument();
    });

    const nameInput = screen.getByLabelText(/Name/i);
    await userEvent.tripleClick(nameInput);
    await userEvent.keyboard('New Organization Name');

    const file = new File(['logo'], 'logo.png', { type: 'image/png' });
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    await userEvent.upload(fileInput, file);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Save changes/i })).toBeInTheDocument();
    });

    const saveButton = screen.getByRole('button', { name: /Save changes/i });
    await userEvent.click(saveButton);

    await waitFor(
      () => {
        expect(args.setOpen).toHaveBeenCalledWith(false);
      },
      { timeout: 3000 }
    );
  }
};

export const Validation: Story = {
  play: async () => {
    await waitFor(() => {
      expect(screen.getByLabelText(/Name/i)).toBeInTheDocument();
    });

    const nameInput = screen.getByLabelText(/Name/i);
    await userEvent.clear(nameInput);

    const saveButton = screen.getByRole('button', { name: /Save changes/i });
    await userEvent.click(saveButton);

    await waitFor(() => {
      expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    });
  }
};

export const Cancel: Story = {
  args: {
    setOpen: fn()
  },
  play: async ({ args }) => {
    args?.setOpen?.mockClear?.();

    await waitFor(() => {
      expect(screen.getByText('Organization settings')).toBeInTheDocument();
    });

    const cancelButton = screen.getByRole('button', { name: /Cancel/i });
    await userEvent.click(cancelButton);

    await waitFor(() => {
      expect(args.setOpen).toHaveBeenCalledWith(false);
    });
  }
};
