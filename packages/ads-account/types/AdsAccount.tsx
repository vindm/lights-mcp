import { Platform } from '#/packages/ads-account/constants/Platform';

export type AdsAccount = {
  id: string;
  createdAt: number;
  updatedAt: number;
  deletedAt: number | null;
  type: Platform;
  adsAccountId: string;
  adsAccountName: string;
  airbyteSourceId?: string;
  workspaceId: string;
  userId?: string;
  accessToken?: string;
  expiredSession: boolean;
  lastSync: number;
  currency: string;
  importResult?: {
    percentage: number;
    completed: boolean;
  };
  failedSync?: number;
};
