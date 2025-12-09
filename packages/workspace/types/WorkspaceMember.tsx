import { Role } from '#/packages/permissions';

type WorkspaceMemberBase = {
  email: string;
  role: Role;
};

export type WorkspaceMemberAccepted = WorkspaceMemberBase & {
  accepted: true;
  firstName: string;
  lastName: string;
  profilePictureUrl: string;
  userId: string;
  memberId: string;
};

export type WorkspaceMemberPending = WorkspaceMemberBase & {
  accepted: false;
  inviteId: string;
};

export type WorkspaceMember = WorkspaceMemberAccepted | WorkspaceMemberPending;
