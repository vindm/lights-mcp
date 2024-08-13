import { render, screen } from '@testing-library/react';
import React from 'react';
import { AnchorProps, NavAnchor } from '../NavAnchor';

describe('NavAnchor', () => {
  const defaultProps = {
    href: '/test',
    size: 'md' as AnchorProps['size'],
    children: 'Test Link'
  };

  const sizes = ['xs', 'sm', 'md', 'lg'] as AnchorProps['size'][];

  it('should render without crashing', () => {
    render(<NavAnchor {...defaultProps} />);
    expect(screen.getByText('Test Link')).toBeInTheDocument();
  });

  sizes.forEach((size) => {
    it('should render with different sizes', () => {
      render(<NavAnchor {...defaultProps} size={size} />);
      expect(screen.getByText('Test Link')).toHaveClass(`text-${size}`);
    });
  });

  it('should render children correctly', () => {
    render(<NavAnchor {...defaultProps}>Child Text</NavAnchor>);
    expect(screen.getByText('Child Text')).toBeInTheDocument();
  });

  it('should apply correct class names based on size', () => {
    const { rerender } = render(<NavAnchor {...defaultProps} size='xs' />);
    expect(screen.getByText('Test Link')).toHaveClass('text-xs');

    rerender(<NavAnchor {...defaultProps} size='sm' />);
    expect(screen.getByText('Test Link')).toHaveClass('text-sm');

    rerender(<NavAnchor {...defaultProps} size='md' />);
    expect(screen.getByText('Test Link')).toHaveClass('text-md');

    rerender(<NavAnchor {...defaultProps} size='lg' />);
    expect(screen.getByText('Test Link')).toHaveClass('text-lg');
  });

  it('should behave as a link when clicked', () => {
    render(<NavAnchor {...defaultProps} />);
    const linkElement = screen.getByText('Test Link');
    expect(linkElement.closest('a')).toHaveAttribute('href', '/test');
  });
});
