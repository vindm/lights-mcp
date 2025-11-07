import { IUserInfo } from '#/packages/user/queries/useUserQuery';

export interface WorkspaceMember {
  firstName?: string;
  lastName?: string;
  email: string;
  memberId?: string;
  inviteId?: string;
  userId: string;
  role: IUserInfo['user']['role'];
  accepted: boolean;
  profilePictureUrl?: string;
}
