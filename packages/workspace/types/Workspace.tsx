import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';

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
  toltReferral?: string;
  isWhitelabel?: boolean;
};

export type WorkspaceWithMembers = Workspace & {
  members: WorkspaceMember[];
};
