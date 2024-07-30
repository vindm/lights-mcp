import { AdsAccount } from '#/src/types/AdsAccount';
import { WorkspaceMember } from '#/src/types/WorkspaceMember';

export type Workspace = {
  id: string;
  createdAt: number;
  updatedAt: number;
  deletedAt: number | null;
  logo: string | null;
  website: string | null;
  name: string;
  airbyteWorkspaceId: string;
  adsAccount: AdsAccount[];
  timezone: string;
};

export type WorkspaceWithMembers = Workspace & {
  members: WorkspaceMember[];
};
