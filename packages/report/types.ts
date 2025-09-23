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

export type UpliftScoresWaiting = {
  hash: string;
  status: 'WAITING_RESULTS';
  results: null;
};

export type AdExample = {
  adId: string;
  adName: string;
  thumbnailUrl: string;
};

export type RawAdExample = {
  adid: string;
  adname: string;
  thumbnailurl: string;
};

export type UpliftScoreEntry = {
  name: string;
  score: number;
  confidence_lower: number;
  confidence_upper: number;
  confidence?: string;
  ad_examples?: AdExample[];
};

export type RawUpliftScoreEntry = {
  name: string;
  score: number;
  confidence_lower: number;
  confidence_upper: number;
  confidence?: string;
  ad_examples?: RawAdExample[];
};

export type RawUpliftScoresDoneSuccess = {
  hash: string;
  status: 'DONE';
  results: {
    status: 'CORRECT';
    dimension: string;
    metric: string;
    scores: RawUpliftScoreEntry[];
    impact_score: number;
    summary?: {
      headline: string;
      bulletpoints: string[];
    };
    num_entries?: number;
    error_message?: null;
  };
};

export type UpliftScoresDoneSuccess = {
  hash: string;
  status: 'DONE';
  results: {
    status: 'CORRECT';
    dimension: string;
    metric: string;
    scores: UpliftScoreEntry[];
    impact_score: number;
    summary?: {
      headline: string;
      bulletpoints: string[];
    };
    num_entries?: number;
    error_message?: null;
  };
};

export type UpliftScoresDoneError = {
  hash: string;
  status: 'DONE';
  results: {
    status: 'INTERNAL_ERROR';
    dimension: string;
    metric: string;
    scores: [];
    impact_score: number;
    summary: null;
    num_entries: null;
    error_message: string;
  };
};

export type RawUpliftScoresResponse =
  | UpliftScoresWaiting
  | RawUpliftScoresDoneSuccess
  | UpliftScoresDoneError;

export type UpliftScoresResponse =
  | UpliftScoresWaiting
  | UpliftScoresDoneSuccess
  | UpliftScoresDoneError;

export type UpliftScoresRequest = {
  adsAccountId: string;
  metric: string;
  dimension: UpliftDimension;
  filters: unknown[];
  currentDate: string;
  timeRange: string;
};
