import { AdBreakdownSpecs, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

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

export interface ContentItemWithParentId extends ContentItem {
  parentId: string;
}
