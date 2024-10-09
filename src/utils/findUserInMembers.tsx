import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { IUserInfo } from '#/src/queries/useUserQuery';

export const findUserInMembers = (user?: IUserInfo['user'], members?: WorkspaceMember[]) =>
  members?.find((member) => member.userId === user?.id || member.email === user?.email);
