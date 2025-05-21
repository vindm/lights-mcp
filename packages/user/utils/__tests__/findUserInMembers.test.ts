import { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { findUserInMembers } from '#/packages/user/utils/findUserInMembers';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';

describe('findUserInMembers', () => {
  const user: IUserInfo['user'] = {
    id: '123',
    email: 'test@example.com',
    firstName: 'Test',
    lastName: 'User',
    profilePictureUrl: 'https://example.com/test.jpg',
    lastLogin: 1722501184330,
    createdAt: 1722501184330,
    updatedAt: 1722501184330
  };
  const members: WorkspaceMember[] = [
    { userId: '123', email: 'test@example.com', role: 'admin', accepted: true },
    { userId: '456', email: 'other@example.com', role: 'member', accepted: true }
  ];

  it('should find the user by ID', () => {
    const result = findUserInMembers(user, members);
    expect(result).toEqual({
      userId: '123',
      email: 'test@example.com',
      role: 'admin',
      accepted: true
    });
  });

  it('should find the user by email if ID does not match', () => {
    const userWithDifferentId = { ...user, id: '999', email: 'test@example.com' };
    const result = findUserInMembers(userWithDifferentId, members);
    expect(result).toEqual({
      userId: '123',
      email: 'test@example.com',
      role: 'admin',
      accepted: true
    });
  });

  it('should return undefined if the user is not found', () => {
    const nonExistentUser = { ...user, id: '999', email: 'nonexistent@example.com' };
    const result = findUserInMembers(nonExistentUser, members);
    expect(result).toBeUndefined();
  });

  it('should return undefined if members list is empty', () => {
    const result = findUserInMembers(user, []);
    expect(result).toBeUndefined();
  });

  it('should return undefined if user is undefined', () => {
    const result = findUserInMembers(undefined, members);
    expect(result).toBeUndefined();
  });

  it('should return undefined if members list is undefined', () => {
    const result = findUserInMembers(user, undefined);
    expect(result).toBeUndefined();
  });
});
