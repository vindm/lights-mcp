import { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';

export const findUserInMembers = (user?: IUserInfo['user'], members?: WorkspaceMember[]) =>
  members?.find((member) => member.userId === user?.id || member.email === user?.email);
