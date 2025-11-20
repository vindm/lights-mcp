import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor } from '@storybook/test';
import { fn } from 'storybook/test';
import { OnboardingStepWorkspaceCreate } from '../OnboardingStepWorkspaceCreate';

const meta = {
  title: 'Pages/Onboarding/WorkspaceCreate',
  component: OnboardingStepWorkspaceCreate,
  args: {
    currentStep: 3,
    totalSteps: 3,
    onSubmit: fn()
  },
  parameters: {
    layout: 'fullscreen'
  }
} satisfies Meta<typeof OnboardingStepWorkspaceCreate>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DefaultRender: Story = {
  play: async () => {
    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: 'Create your first workspace' })
      ).toBeInTheDocument();
    });

    expect(screen.getByText('3/3')).toBeInTheDocument();
    expect(screen.getByText(/one workspace per client/i)).toBeInTheDocument();
    expect(screen.getByLabelText('Workspace name')).toBeInTheDocument();
    expect(screen.getByText(/Start by using the name of a client or account/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Start using Superads/i })).toBeInTheDocument();
  }
};

export const FillAndSubmitForm: Story = {
  args: {
    onSubmit: fn()
  },
  play: async ({ args }) => {
    args.onSubmit.mockClear?.();

    const nameInput = await screen.findByLabelText('Workspace name');
    await userEvent.type(nameInput, 'Client A Workspace');

    const submitButton = screen.getByRole('button', { name: /Start using Superads/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(args.onSubmit).toHaveBeenCalledTimes(1);
      const callArgs = args.onSubmit.mock.calls[0];
      expect(callArgs[0]).toEqual({
        name: 'Client A Workspace'
      });
    });
  }
};

export const RequiredNameValidation: Story = {
  args: {
    onSubmit: fn()
  },
  play: async ({ args }) => {
    args.onSubmit.mockClear?.();

    const submitButton = screen.getByRole('button', { name: /Start using Superads/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Workspace name is required')).toBeInTheDocument();
    });

    expect(args.onSubmit).not.toHaveBeenCalled();
  }
};

export const NameValidationWithSpamPattern: Story = {
  args: {
    onSubmit: fn()
  },
  play: async ({ args }) => {
    args.onSubmit.mockClear?.();

    const nameInput = await screen.findByLabelText('Workspace name');

    await userEvent.type(nameInput, 'https://spam-website.com');

    const submitButton = screen.getByRole('button', { name: /Start using Superads/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Invalid workspace name')).toBeInTheDocument();
    });

    expect(args.onSubmit).not.toHaveBeenCalled();
  }
};

export const NameValidationWithEmojis: Story = {
  args: {
    onSubmit: fn()
  },
  play: async ({ args }) => {
    args.onSubmit.mockClear?.();

    const nameInput = await screen.findByLabelText('Workspace name');

    await userEvent.type(nameInput, 'Client Workspace 🎉');

    const submitButton = screen.getByRole('button', { name: /Start using Superads/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Invalid workspace name')).toBeInTheDocument();
    });

    expect(args.onSubmit).not.toHaveBeenCalled();
  }
};

export const NameValidationWithWwwPrefix: Story = {
  args: {
    onSubmit: fn()
  },
  play: async ({ args }) => {
    args.onSubmit.mockClear?.();

    const nameInput = await screen.findByLabelText('Workspace name');

    await userEvent.type(nameInput, 'www.example.com');

    const submitButton = screen.getByRole('button', { name: /Start using Superads/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Invalid workspace name')).toBeInTheDocument();
    });

    expect(args.onSubmit).not.toHaveBeenCalled();
  }
};

export const NameErrorDisappearsWhenCorrected: Story = {
  args: {
    onSubmit: fn()
  },
  play: async ({ args }) => {
    args.onSubmit.mockClear?.();

    const nameInput = await screen.findByLabelText('Workspace name');
    const submitButton = screen.getByRole('button', { name: /Start using Superads/i });

    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Workspace name is required')).toBeInTheDocument();
    });

    await userEvent.type(nameInput, 'Valid Workspace Name');
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.queryByText('Workspace name is required')).not.toBeInTheDocument();
    });
  }
};

export const SpamPatternErrorDisappearsWhenCorrected: Story = {
  args: {
    onSubmit: fn()
  },
  play: async ({ args }) => {
    args.onSubmit.mockClear?.();

    const nameInput = await screen.findByLabelText('Workspace name');
    const submitButton = screen.getByRole('button', { name: /Start using Superads/i });

    await userEvent.type(nameInput, 'https://spam.com');
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Invalid workspace name')).toBeInTheDocument();
    });

    await userEvent.clear(nameInput);
    await userEvent.type(nameInput, 'Client Workspace');
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.queryByText('Invalid workspace name')).not.toBeInTheDocument();
      expect(args.onSubmit).toHaveBeenCalledTimes(1);
    });
  }
};

export const LongWorkspaceName: Story = {
  args: {
    onSubmit: fn()
  },
  play: async ({ args }) => {
    args.onSubmit.mockClear?.();

    const nameInput = await screen.findByLabelText('Workspace name');
    const longName = 'A Very Long Workspace Name That Contains Multiple Words And Is Still Valid';

    await userEvent.type(nameInput, longName);

    const submitButton = screen.getByRole('button', { name: /Start using Superads/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(args.onSubmit).toHaveBeenCalledTimes(1);
      const callArgs = args.onSubmit.mock.calls[0];
      expect(callArgs[0]).toEqual({
        name: longName
      });
    });
  }
};

export const SingleCharacterName: Story = {
  args: {
    onSubmit: fn()
  },
  play: async ({ args }) => {
    args.onSubmit.mockClear?.();

    const nameInput = await screen.findByLabelText('Workspace name');

    await userEvent.type(nameInput, 'A');

    const submitButton = screen.getByRole('button', { name: /Start using Superads/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(args.onSubmit).toHaveBeenCalledTimes(1);
      const callArgs = args.onSubmit.mock.calls[0];
      expect(callArgs[0]).toEqual({
        name: 'A'
      });
    });
  }
};
