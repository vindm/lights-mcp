import { ContentItemType } from '#/packages/content-item/types/ContentItem';

export interface ReportProps {
  uuid: string;
  latestSelectedAdsAccountId?: string;
}

export interface ReportContentProps {
  isLoading: boolean;
  report?: any;
  isDraft?: boolean;
  parentId?: string;
  latestSelectedAdsAccountId?: string;
  childIdAfter?: string;
}

export interface ReportDraftProps {
  parentId: string;
  childIdAfter?: string;
  latestSelectedAdsAccountId?: string;
}

export enum ReportType {
  BREAKDOWN = 'breakdown',
  CATEGORIZATION = 'categorization',
  UPLIFT = 'uplift'
}

export const REPORT_TYPE_TO_CONTENT_ITEM_TYPE: Record<ReportType, ContentItemType> = {
  [ReportType.BREAKDOWN]: ContentItemType.BREAKDOWN_REPORT,
  [ReportType.CATEGORIZATION]: ContentItemType.CATEGORIZATION_REPORT,
  [ReportType.UPLIFT]: ContentItemType.UPLIFT_REPORT
};

export const CONTENT_ITEM_TYPE_TO_REPORT_TYPE: Record<ContentItemType, ReportType | null> = {
  [ContentItemType.BREAKDOWN_REPORT]: ReportType.BREAKDOWN,
  [ContentItemType.CATEGORIZATION_REPORT]: ReportType.CATEGORIZATION,
  [ContentItemType.UPLIFT_REPORT]: ReportType.UPLIFT,
  [ContentItemType.ROOT]: null,
  [ContentItemType.BOARD]: null,
  [ContentItemType.ADGEN_CHAT]: null,
  [ContentItemType.TEXT]: null
};
