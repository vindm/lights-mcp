import type { Meta, StoryObj } from '@storybook/nextjs';
import { ErrorPage } from '../ErrorPage';

const meta: Meta<typeof ErrorPage> = {
  title: 'Pages/NotFound',
  component: ErrorPage,
  parameters: {
    layout: 'fullscreen'
  }
};

export default meta;
type Story = StoryObj<typeof ErrorPage>;

export const Default: Story = {
  args: {
    title: 'Page not found',
    subtitle: 'The page you are looking for has been removed, renamed or unavailable.',
    buttonText: 'Back to Homepage',
    fallbackURL: '/'
  }
};

export const Unauthorized: Story = {
  args: {
    title: 'Unauthorized Access',
    subtitle: 'You do not have permission to access this page.',
    buttonText: 'Go to Login',
    fallbackURL: '/login',
    status: 401
  }
};

export const CustomError: Story = {
  args: {
    title: 'Something went wrong',
    subtitle: 'An unexpected error occurred. Please try again later.',
    buttonText: 'Refresh Page',
    fallbackURL: '#'
  }
};
