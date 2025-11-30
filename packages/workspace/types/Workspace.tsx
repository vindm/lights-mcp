import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import { WorkspaceMemberAccepted } from '#/packages/workspace/types/WorkspaceMember';
import { AdSpendRange } from './AdSpendRange';
import { IndustryType } from '../components/IndustryType';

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
  adSpendRange?: keyof typeof AdSpendRange;
  industryType?: keyof typeof IndustryType;
  organizationId?: string | null;
};

export type WorkspaceWithMembers = Workspace & {
  members: WorkspaceMemberAccepted[];
};
