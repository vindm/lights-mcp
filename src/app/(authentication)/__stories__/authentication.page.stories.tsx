import type { Meta, StoryObj } from '@storybook/react';
import { CurrentStep } from '#/packages/authentication/components/AuthenticationFlow';
import { AuthenticationFlowType } from '#/packages/authentication/components/AuthenticationFlowType';
import Page from '../login/page';

const meta: Meta<typeof Page> = {
  title: 'Pages/Authentication',
  component: Page,
  parameters: {
    layout: 'fullscreen'
  },

  args: {
    searchParams: {
      next: '/',
      utm_from: 'storybook'
    }
  }
};

export default meta;
type Story = StoryObj<typeof Page>;

export const Login: Story = {};

export const Signup: Story = {
  args: {
    authenticationFlowType: AuthenticationFlowType.SIGNUP
  }
};

export const ResetPassword: Story = {
  args: {
    authenticationFlowType: AuthenticationFlowType.RESET_PASSWORD
  }
};

export const ConfirmResetPassword: Story = {
  args: {
    currentStep: CurrentStep.CONFIRM_RESET_PASSWORD_WITH_CODE
  }
};

export const ConfirmSignUp: Story = {
  args: {
    currentStep: CurrentStep.CONFIRM_SIGN_UP
  }
};
