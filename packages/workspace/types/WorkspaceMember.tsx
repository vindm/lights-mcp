export interface WorkspaceMember {
  firstName?: string;
  lastName?: string;
  email: string;
  memberId?: string;
  inviteId?: string;
  userId: string;
  role: string;
  accepted: boolean;
  profilePictureUrl?: string;
}
