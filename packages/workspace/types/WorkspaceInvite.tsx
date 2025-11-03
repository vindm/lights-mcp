import { WorkspaceWithMembers } from '#/packages/workspace/types/Workspace';

export interface WorkspaceInvite {
  id: string;
  createdAt: Date; // or string if you use ISO format
  updatedAt: Date; // or string
  deletedAt?: Date | null; // or string
  email?: string | null;
  existingUser: boolean;
  fromName: string;
  workspace: WorkspaceWithMembers;
  role: 'ADMIN' | 'COLLABORATOR';
  acceptedAt?: Date | null; // or string
  acceptedUser: string | null;
  organizationId?: string;
}
