import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor } from '@storybook/test';
import { fn } from 'storybook/test';
import { OrganizationType } from '#/packages/api/organization';
import { OnboardingStepBusinessTypeSelect } from '../OnboardingStepBusinessTypeSelect';

const meta = {
  title: 'Pages/Onboarding/BusinessTypeSelect',
  component: OnboardingStepBusinessTypeSelect,
  args: {
    currentStep: 1,
    totalSteps: 3,
    onSelect: fn()
  },
  parameters: {
    layout: 'fullscreen'
  }
} satisfies Meta<typeof OnboardingStepBusinessTypeSelect>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DefaultRender: Story = {
  play: async () => {
    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: 'What kind of business best represents you?' })
      ).toBeInTheDocument();
    });

    expect(screen.getByText('1/3')).toBeInTheDocument();
    expect(screen.getByText('Agency')).toBeInTheDocument();
    expect(screen.getByText('In-house team')).toBeInTheDocument();
    expect(screen.getByText('I work at an agency and serve multiple clients')).toBeInTheDocument();
    expect(
      screen.getByText('I work at a company with its own internal marketing team')
    ).toBeInTheDocument();

    const continueButton = screen.getByRole('button', { name: /Continue/i });
    expect(continueButton).toBeDisabled();
  }
};

export const SelectBusinessTypes: Story = {
  args: {
    onSelect: fn()
  },
  play: async ({ args }) => {
    args.onSelect.mockClear?.();

    const agencyButton = await screen.findByRole('button', { name: /Agency/i });
    const inHouseButton = await screen.findByRole('button', { name: /In-house team/i });

    await userEvent.click(agencyButton);
    await waitFor(() => {
      expect(agencyButton).toHaveClass('border-primary-500');
    });

    const continueButton = screen.getByRole('button', { name: /Continue/i });
    expect(continueButton).toBeEnabled();

    await userEvent.click(inHouseButton);
    await waitFor(() => {
      expect(inHouseButton).toHaveClass('border-primary-500');
      expect(agencyButton).not.toHaveClass('border-primary-500');
    });

    await userEvent.click(continueButton);

    await waitFor(() => {
      expect(args.onSelect).toHaveBeenCalledWith(OrganizationType.ORGANIZATION);
      expect(args.onSelect).toHaveBeenCalledTimes(1);
    });
  }
};
