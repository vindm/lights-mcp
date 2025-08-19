import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import type { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';

export enum ContentItemType {
  ROOT = 'ROOT',
  BOARD = 'BOARD',
  BREAKDOWN_REPORT = 'BREAKDOWN_REPORT',
  ADGEN_CHAT = 'ADGEN_CHAT',
  TEXT = 'TEXT',
  CATEGORIZATION_REPORT = 'CATEGORIZATION_REPORT',
  UPLIFT_REPORT = 'UPLIFT_REPORT'
}

export const ContentItemTypeLabels: Record<ContentItemType, string> = {
  ROOT: 'Root',
  BOARD: 'Board',
  BREAKDOWN_REPORT: 'Report',
  ADGEN_CHAT: 'AdGen Chat',
  TEXT: 'Text',
  CATEGORIZATION_REPORT: 'Categorization Report',
  UPLIFT_REPORT: 'Uplift Report'
};

export interface ContentItem {
  id: string;
  createdAt: number;
  updatedAt: number;
  deletedAt: number | null;
  children: string[];
  workspaceId: string;
  description: string;
  data?: AdBreakdownSpecs;
  specs: AdBreakdownSpecs | { content: string };
  isRoot: boolean;
  isFolder: boolean;
  name: string;
  icon?: string | null;
  publicKey?: ContentItemPublicKey | null;
  published?: boolean;
  parentId: string | null;
  isDraft?: boolean;
  temp?: boolean; // fixme
  type: ContentItemType;
  blocked?: boolean;
}

export interface SidebarContentItem {
  id: string;
  name: string;
  isFolder: boolean;
  isRoot: boolean;
  children: string[];
  selectedVisualization?: ChartType;
  parentPath?: string[];
  isFetching?: boolean;
}

export type ContentItemPublicKey = string;

export interface ContentItemByPublicKey {
  item: ContentItem;
  adAccount: AdsAccount;
  adAccounts?: AdsAccount[];
  publicChildren: string[];

  workspaceName?: string;
  workspaceLogo?: string;
}

export interface ContentItemWithParentId extends ContentItem {
  parentId: string;
}
