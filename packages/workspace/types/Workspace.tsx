import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { AdSpendRange } from './AdSpendRange';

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
  subscriptionType: SubscriptionType;
  adSpendRange?: AdSpendRange;
};

export type WorkspaceWithMembers = Workspace & {
  members: WorkspaceMember[];
};
