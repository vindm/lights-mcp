import { META_ACCOUNT_STATUSES } from '#/packages/ads-account/constants/metaAccountStatuses';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';

export interface WorkspaceAdAccountRequest {
  id?: string;
  type: AdsAccount['type'];
  accountId: string;
  loginAccountId?: string;
  name: string;
  currency: string;
  accessToken: string;
  refreshToken?: string;

  amountSpent?: number;
  age?: number;
  accountStatus?: keyof typeof META_ACCOUNT_STATUSES;
}
