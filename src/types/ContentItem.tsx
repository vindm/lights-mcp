import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { AdsAccount } from '#/src/types/AdsAccount';

export interface ContentItem {
  id: string;
  createdAt: number;
  updatedAt: number;
  deletedAt: number | null;
  children: string[];
  workspaceId: string;
  description: string;
  data?: AdBreakdownSpecs;
  specs: AdBreakdownSpecs;
  isRoot: boolean;
  isFolder: boolean;
  name: string;
  icon?: string | null;
  publicKey: ContentItemPublicKey | null;
  published: boolean;
  parentId: string | null;
}

export type ContentItemPublicKey = string;

export interface ContentItemByPublicKey {
  item: ContentItem;
  adAccount: AdsAccount;
}

export interface ContentItemWithParentId extends ContentItem {
  parentId: string;
}
