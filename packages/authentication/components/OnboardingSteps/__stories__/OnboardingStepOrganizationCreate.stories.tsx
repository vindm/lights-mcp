import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor } from '@storybook/test';
import { fn } from 'storybook/test';
import { OnboardingStepOrganizationCreate } from '../OnboardingStepOrganizationCreate';

const meta = {
  title: 'Pages/Onboarding/OrganizationCreate',
  component: OnboardingStepOrganizationCreate,
  args: {
    currentStep: 2,
    totalSteps: 3,
    onSubmit: fn()
  },
  parameters: {
    layout: 'fullscreen'
  }
} satisfies Meta<typeof OnboardingStepOrganizationCreate>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DefaultRender: Story = {
  play: async () => {
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Create your organization' })).toBeInTheDocument();
    });

    expect(screen.getByText('2/3')).toBeInTheDocument();
    expect(screen.getByLabelText('Organization name')).toBeInTheDocument();
    expect(screen.getByLabelText('Website')).toBeInTheDocument();
    expect(screen.getByText("What's your average monthly ad spend?")).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Continue/i })).toBeInTheDocument();
  }
};

export const FillAndSubmitForm: Story = {
  args: {
    onSubmit: fn()
  },
  play: async ({ args }) => {
    args.onSubmit.mockClear?.();

    const nameInput = await screen.findByLabelText('Organization name');
    const websiteInput = screen.getByLabelText('Website');

    await userEvent.type(nameInput, 'Acme Corporation');
    await userEvent.type(websiteInput, 'https://www.acme.com');

    const selectButton = screen.getByRole('button', { name: /Please select a range/i });
    await userEvent.click(selectButton);

    const option = await screen.findByText('$50,000 - $100,000');
    await userEvent.click(option);

    const submitButton = screen.getByRole('button', { name: /Continue/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(args.onSubmit).toHaveBeenCalledTimes(1);
      const callArgs = args.onSubmit.mock.calls[0];
      expect(callArgs[0]).toEqual({
        name: 'Acme Corporation',
        website: 'https://www.acme.com',
        adSpendRange: 'BETWEEN_50000_AND_100000'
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

    const submitButton = screen.getByRole('button', { name: /Continue/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Organization name is required')).toBeInTheDocument();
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

    const nameInput = await screen.findByLabelText('Organization name');

    await userEvent.type(nameInput, 'https://spam-site.com');

    const submitButton = screen.getByRole('button', { name: /Continue/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Invalid organization name')).toBeInTheDocument();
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

    const nameInput = await screen.findByLabelText('Organization name');

    await userEvent.type(nameInput, 'My Company 🚀');

    const submitButton = screen.getByRole('button', { name: /Continue/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Invalid organization name')).toBeInTheDocument();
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

    const nameInput = await screen.findByLabelText('Organization name');
    const submitButton = screen.getByRole('button', { name: /Continue/i });

    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Organization name is required')).toBeInTheDocument();
    });

    await userEvent.type(nameInput, 'Valid Company Name');
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.queryByText('Organization name is required')).not.toBeInTheDocument();
    });
  }
};

export const InvalidWebsiteUrlValidation: Story = {
  args: {
    onSubmit: fn()
  },
  play: async ({ args }) => {
    args.onSubmit.mockClear?.();

    const nameInput = await screen.findByLabelText('Organization name');
    const websiteInput = screen.getByLabelText('Website');

    await userEvent.type(nameInput, 'Acme Corporation');
    await userEvent.type(websiteInput, 'not-a-valid-url');

    const submitButton = screen.getByRole('button', { name: /Continue/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Please type in a valid website')).toBeInTheDocument();
    });

    expect(args.onSubmit).not.toHaveBeenCalled();
  }
};

export const WebsiteErrorDisappearsWhenCorrected: Story = {
  args: {
    onSubmit: fn()
  },
  play: async ({ args }) => {
    args.onSubmit.mockClear?.();

    const nameInput = await screen.findByLabelText('Organization name');
    const websiteInput = screen.getByLabelText('Website');
    const submitButton = screen.getByRole('button', { name: /Continue/i });

    await userEvent.type(nameInput, 'Acme Corporation');
    await userEvent.type(websiteInput, 'invalid');
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Please type in a valid website')).toBeInTheDocument();
    });

    await userEvent.clear(websiteInput);
    await userEvent.type(websiteInput, 'https://www.acme.com');
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.queryByText('Please type in a valid website')).not.toBeInTheDocument();
    });
  }
};

export const EmptyWebsiteIsValid: Story = {
  args: {
    onSubmit: fn()
  },
  play: async ({ args }) => {
    args.onSubmit.mockClear?.();

    const nameInput = await screen.findByLabelText('Organization name');
    await userEvent.type(nameInput, 'Acme Corporation');

    const submitButton = screen.getByRole('button', { name: /Continue/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(args.onSubmit).toHaveBeenCalledTimes(1);
      const callArgs = args.onSubmit.mock.calls[0];
      expect(callArgs[0]).toMatchObject({
        name: 'Acme Corporation'
      });
    });
  }
};

export const MultipleValidationErrors: Story = {
  args: {
    onSubmit: fn()
  },
  play: async ({ args }) => {
    args.onSubmit.mockClear?.();

    const nameInput = await screen.findByLabelText('Organization name');
    const websiteInput = screen.getByLabelText('Website');

    await userEvent.type(nameInput, 'https://spam.com');
    await userEvent.type(websiteInput, 'not-valid');

    const submitButton = screen.getByRole('button', { name: /Continue/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Invalid organization name')).toBeInTheDocument();
      expect(screen.getByText('Please type in a valid website')).toBeInTheDocument();
    });

    expect(args.onSubmit).not.toHaveBeenCalled();
  }
};

export const AllFieldsFilledWithValidData: Story = {
  args: {
    onSubmit: fn()
  },
  play: async ({ args }) => {
    args.onSubmit.mockClear?.();

    const nameInput = await screen.findByLabelText('Organization name');
    const websiteInput = screen.getByLabelText('Website');

    await userEvent.type(nameInput, 'Test Organization');
    await userEvent.type(websiteInput, 'https://example.com');

    const selectButton = screen.getByRole('button', { name: /Please select a range/i });
    await userEvent.click(selectButton);

    const option = await screen.findByText('Less than $25,000');
    await userEvent.click(option);

    const submitButton = screen.getByRole('button', { name: /Continue/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(args.onSubmit).toHaveBeenCalledTimes(1);
      const callArgs = args.onSubmit.mock.calls[0];
      expect(callArgs[0]).toEqual({
        name: 'Test Organization',
        website: 'https://example.com',
        adSpendRange: 'LESS_THAN_25000'
      });
    });
  }
};
