import { IUserInfo } from '#/src/queries/useUserQuery';
import { WorkspaceMember } from '#/src/types/WorkspaceMember';

export const findUserInMembers = (user?: IUserInfo['user'], members?: WorkspaceMember[]) =>
  members?.find((member) => member.userId === user?.id || member.email === user?.email);
