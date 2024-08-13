import { render, screen } from '@testing-library/react';
import React from 'react';
import { ActionButton, ActionButtonProps } from '../ActionButton';

describe('ActionButton', () => {
  const defaultProps: ActionButtonProps = {
    label: 'Test Label',
    message: 'Test Message',
    icon: () => <svg data-testid='icon' />,
    iconColor: 'red',
    onClick: jest.fn()
  };

  it('should render without crashing', () => {
    render(<ActionButton {...defaultProps} />);
    expect(screen.getByText('Test Label')).toBeInTheDocument();
    expect(screen.getByText('Test Message')).toBeInTheDocument();
  });

  it('should display the correct label and message', () => {
    render(<ActionButton {...defaultProps} />);
    expect(screen.getByText('Test Label')).toBeInTheDocument();
    expect(screen.getByText('Test Message')).toBeInTheDocument();
  });
});
