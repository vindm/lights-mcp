import { render, screen } from '@testing-library/react';
import React from 'react';
import '@testing-library/jest-dom';
import { Initials } from '../AvatarInitials';
import { AvatarStack, AvatarStackProps } from '../AvatarStack';
import { classNameByAvatarSize } from '../consts';
import { AvatarSize } from '../types';

const mockUsers = [
  {
    userId: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'johndoe@email.com',
    profilePictureUrl: 'https://randomuser.me/api/portraits',
    tooltip: 'Tooltip Test'
  },
  {
    userId: '2',
    firstName: 'Jane',
    lastName: 'Doe',
    email: 'janedoe@email.com',
    profilePictureUrl: 'https://randomuser.me/api/portraits'
  },
  {
    userId: '3',
    firstName: 'Alice',
    lastName: 'Smith',
    email: 'alicesmith@email.com',
    profilePictureUrl: 'https://randomuser.me/api/portraits'
  },
  {
    userId: '4',
    firstName: 'Bob',
    lastName: 'Johnson',
    email: 'bobjohnson@email.com',
    profilePictureUrl: 'https://randomuser.me/api/portraits'
  },
  {
    userId: '5',
    firstName: 'Charlie',
    lastName: 'Brown',
    email: 'charliebrown@email.com',
    profilePictureUrl: 'https://randomuser.me/api/portraits'
  }
];

const TestComponent = ({
  noId = false,
  ...props
}: Omit<AvatarStackProps, 'children'> & { noId?: boolean }) => (
  <AvatarStack {...props}>
    {mockUsers.map((user) => (
      <Initials
        key={user.userId}
        className={'outline outline-white shadow-md'}
        id={noId ? undefined : Number(user.userId)}
        name={[user?.firstName, user?.lastName].filter(Boolean).join(' ') || user.email}
        picture={user?.profilePictureUrl}
      />
    ))}
  </AvatarStack>
);

describe('AvatarStack', () => {
  it('renders with default props', () => {
    render(<TestComponent />);
    const avatarStack = screen.getByTestId('avatar-stack');
    expect(avatarStack).toBeInTheDocument();
  });

  (['sm', 'md', 'lg', 'xl', '2xl', '3xl'] as AvatarSize[]).forEach((size) => {
    it(`applies size ${size}`, () => {
      render(<TestComponent size={size} />);
      const avatar1 = screen.getByTestId(`avatar-1`);

      expect(avatar1).toHaveClass(classNameByAvatarSize[size]);
    });
  });

  it('limits number of avatars displayed', () => {
    render(<TestComponent limit={3} total={5} />);
    const avatars = screen.getAllByTestId(new RegExp('avatar-\\d+'));
    expect(avatars.length).toBe(3);
    expect(screen.getByText('+2')).toBeInTheDocument();
  });

  it('displays correct number in +X avatar when total exceeds limit', () => {
    const total = 10;
    const limit = 5;
    render(<TestComponent total={total} limit={limit} />);
    expect(screen.getByText(`+${total - limit}`)).toBeInTheDocument();
  });

  it('applies custom avatarClassName', () => {
    const customClass = 'transform scale-75';
    render(<TestComponent avatarClassName={customClass} />);
    const avatar = screen.getByTestId('avatar-1');
    expect(avatar).toHaveClass(customClass);
  });

  it('applies custom defaultColor', () => {
    // This test assumes that the Avatar component applies a style or class based on the defaultColor prop
    const customColor = 'bg-blue';
    render(<TestComponent defaultColor={customColor} noId />);
    const avatar = screen.getByTestId('avatar-1');
    expect(avatar).toHaveClass(customColor);
  });

  it('renders children correctly', () => {
    render(
      <AvatarStack>
        <div data-testid='child-avatar'>Child Avatar</div>
      </AvatarStack>
    );
    const childAvatar = screen.getByTestId('child-avatar');
    expect(childAvatar).toBeInTheDocument();
  });
});
