import { render, screen } from '@testing-library/react';
import React from 'react';
import { NavButton, NavButtonProps } from '../NavButton';

describe('NavButton', () => {
  const defaultProps: NavButtonProps = {
    to: '/test',
    children: 'Test Button'
  };

  it('should render without crashing', () => {
    render(<NavButton {...defaultProps} />);
    expect(screen.getByText('Test Button')).toBeInTheDocument();
  });

  it('should render correctly with "to" prop', () => {
    render(<NavButton {...defaultProps} />);
    const linkElement = screen.getByText('Test Button').closest('a');
    expect(linkElement).toHaveAttribute('href', '/test');
  });

  it('should render correctly without "to" prop', () => {
    render(<NavButton {...defaultProps} to={undefined} />);
    const buttonElement = screen.getByText('Test Button').closest('button');
    expect(buttonElement).toBeInTheDocument();
  });

  it('should behave as a link when "to" prop is provided', () => {
    render(<NavButton {...defaultProps} />);
    const linkElement = screen.getByText('Test Button').closest('a');
    expect(linkElement).toHaveAttribute('href', '/test');
  });

  it('should behave as a button when "to" prop is not provided', () => {
    render(<NavButton {...defaultProps} to={undefined} />);
    const buttonElement = screen.getByText('Test Button').closest('button');
    expect(buttonElement).toBeInTheDocument();
  });
});
