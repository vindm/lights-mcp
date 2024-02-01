import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { AdsAccount } from '#/src/types/Workspace';

export interface ContentItem {
  id: string;
  createdAt: number;
  updatedAt: number;
  deletedAt: number | null;
  children: string[];
  workspaceId: string;
  description: string;
  data: AdBreakdownSpecs;
  specs: AdBreakdownSpecs;
  isRoot: boolean;
  isFolder: boolean;
  name: string;
  icon: string | null;
  publicKey: string | null;
  published: boolean;
}

export interface ContentItemByPublicKey {
  item: ContentItem;
  adAccount: AdsAccount;
}

export interface ContentItemWithParentId extends ContentItem {
  parentId: string;
}
