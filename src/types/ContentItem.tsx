import { AdBreakdownModelValue, AdBreakdownStats } from '#/src/types/AdBreakdownModel';

export interface ContentItem {
  id: string;
  createdAt: number;
  updatedAt: number;
  deletedAt: number | null;
  children: string[];
  workspaceId: string;
  description: string;
  data: AdBreakdownModelValue;
  specs: AdBreakdownStats;
  isRoot: boolean;
  isFolder: boolean;
  name: string;
  icon: string | null;
  publicKey: string | null;
  published: boolean;
}

export interface ContentItemWithParentId extends ContentItem {
  parentId: string;
}
