import { IUserInfo } from '#/src/queries/useUserQuery';
import { WorkspaceMember } from '#/src/types/WorkspaceMember';

export const findUserInMembers = (user?: IUserInfo, members?: WorkspaceMember[]) =>
  members?.find((member) => member.userId === user?.sub || member.email === user?.email);
