import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { UPLIFT_DIMENSIONS } from './uplift/constants';

export type UpliftDimension = (typeof UPLIFT_DIMENSIONS)[keyof typeof UPLIFT_DIMENSIONS];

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
  reportType?: ContentItemType;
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

export type UpliftScoreEntry = {
  name: string;
  score: number;
  groupSize: number;
  impressions: number;
  spend: number;
};

export type RawUpliftScoreData = {
  score: number;
  groupSize: number;
  impressions: number;
  spend: number;
};

export type RawUpliftScoresResponseItem = {
  optimisationTarget: string;
  dimension: string;
  scores: Record<string, RawUpliftScoreData>;
  impactScore: number;
};

export type RawUpliftScoresResponse = RawUpliftScoresResponseItem[];

export type UpliftScoresResponse = {
  optimisationTarget: string;
  dimension: string;
  scores: UpliftScoreEntry[];
  impactScore: number;
};

export type UpliftScoresRequest = {
  adsAccountId: string;
  optimisationTarget: string;
  registeredDimensions: string[];
  runtimeDimensions?: Record<string, unknown>;
  dateRange?: {
    start: string;
    end: string;
  };
  filters?: unknown[];
};
