import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor } from '@storybook/test';
import { fn } from 'storybook/test';
import { ConfirmModal } from './ConfirmModal';

const meta = {
  title: 'Modals/ConfirmModal',
  component: ConfirmModal,
  args: {
    isOpen: true,
    title: 'Remove organization member',
    message: (
      <p>
        Removing this member will revoke their access to every workspace in your organization.
        <br />
        <br />
        Are you sure you want to continue?
      </p>
    ),
    confirmLabel: 'Remove',
    confirmLoadingLabel: 'Removing...',
    onClose: fn(),
    onConfirm: fn()
  },
  parameters: {
    layout: 'centered'
  }
} satisfies Meta<typeof ConfirmModal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DefaultRender: Story = {
  play: async () => {
    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: 'Remove organization member' })
      ).toBeInTheDocument();
    });

    expect(screen.getByText(/Removing this member will revoke/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Remove/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Cancel/i })).toBeInTheDocument();
  }
};

export const ConfirmAction: Story = {
  args: {
    onConfirm: fn()
  },
  play: async ({ args }) => {
    args.onConfirm.mockClear?.();

    const confirmButton = await screen.findByRole('button', { name: /Remove/i });
    await userEvent.click(confirmButton);

    await waitFor(() => {
      expect(args.onConfirm).toHaveBeenCalledTimes(1);
    });
  }
};

export const LoadingState: Story = {
  args: {
    isSubmitting: true
  },
  play: async () => {
    const confirmButton = await screen.findByRole('button', { name: /Removing.../i });
    expect(confirmButton).toBeDisabled();

    const cancelButton = screen.getByRole('button', { name: /Cancel/i });
    expect(cancelButton).toBeDisabled();
  }
};

export const CancelAction: Story = {
  args: {
    onClose: fn()
  },
  play: async ({ args }) => {
    args.onClose.mockClear?.();

    const cancelButton = await screen.findByRole('button', { name: /Cancel/i });
    await userEvent.click(cancelButton);

    expect(args.onClose).toHaveBeenCalledTimes(1);
  }
};

export const OverlayDismiss: Story = {
  args: {
    onClose: fn()
  },
  play: async ({ args }) => {
    args.onClose.mockClear?.();

    const overlay = await screen.findByTestId('modal-overlay');
    await userEvent.click(overlay);

    await waitFor(() => {
      expect(args.onClose).toHaveBeenCalledTimes(1);
    });
  }
};
