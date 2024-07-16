import { render } from '@testing-library/react';
import React from 'react';
import { Avatar, AvatarInitials, Initials } from '../AvatarInitials';
import { classNameByAvatarSize } from '../consts';
import { AvatarSize } from '../types';

describe('Avatar Component', () => {
  it('renders correctly with default props', () => {
    const { container } = render(<Avatar />);
    expect(container.firstChild).toHaveClass(
      'inline-flex shrink-0 items-center justify-center rounded-full overflow-hidden cursor-default bg-white h-5 w-5 text-xs'
    );
  });

  it('applies correct classes based on size prop', () => {
    const sizes: AvatarSize[] = ['sm', 'md', 'lg', 'xl', '2xl', '3xl'];
    sizes.forEach((size) => {
      const { container } = render(<Avatar size={size} />);
      expect(container.firstChild).toHaveClass(
        `inline-flex shrink-0 items-center justify-center rounded-full overflow-hidden cursor-default bg-white ${classNameByAvatarSize[size]}`
      );
    });
  });

  it('renders children correctly', () => {
    const { getByText } = render(<Avatar>Test Child</Avatar>);
    expect(getByText('Test Child')).toBeInTheDocument();
  });
});

describe('AvatarInitials Component', () => {
  it('renders Avatar component with correct props', () => {
    const { getByText } = render(<AvatarInitials name='John Doe' />);
    expect(getByText('J')).toBeInTheDocument();
  });
});

describe('Initials Component', () => {
  it('renders an image if picture prop is provided', () => {
    const { getByAltText } = render(<Initials picture='url/to/picture.jpg' />);
    expect(getByAltText('Your picture')).toBeInTheDocument();
  });

  it('calculates and displays the initial correctly', () => {
    const { getByText } = render(<Initials name='John Doe' />);
    expect(getByText('J')).toBeInTheDocument();
  });
});
