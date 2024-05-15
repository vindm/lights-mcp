import { Platform } from '#/src/constants/Platform';
import { WorkspaceMember } from '#/src/types/WorkspaceMember';

export type AdsAccount = {
  id: string;
  createdAt: number;
  updatedAt: number;
  deletedAt: number | null;
  type: Platform;
  adsAccountId: string;
  adsAccountName: string;
  airbyteSourceId: string;
  workspaceId: string;
  userId?: string;
  accessToken: string;
  expiredSession: boolean;
  lastSync: number;
  currency: string;
  importResult: {
    percentage: number;
    completed: boolean;
  };
};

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
};

export type WorkspaceWithMembers = Workspace & {
  members: WorkspaceMember[];
};
