import { type UpliftDimension } from '../types';

export type { UpliftDimension };

// Allowed dimensions for uplift reports
export const UPLIFT_DIMENSIONS = {
  AI_EMOTION: 'AI_EMOTION',
  CAMPAIGN_NAME: 'CAMPAIGN_NAME'
} as const;

export const UPLIFT_DIMENSION_OPTIONS = [
  {
    id: 'AI_EMOTION',
    value: 'AI_EMOTION',
    label: 'AI Emotion',
    lowerCase: 'aiEmotion'
  },
  { id: 'CAMPAIGN_NAME', value: 'CAMPAIGN_NAME', label: 'Campaign Name', lowerCase: 'campaignName' }
] as const;

// Default dimensions to show initially
export const DEFAULT_UPLIFT_DIMENSIONS: UpliftDimension[] = [
  UPLIFT_DIMENSIONS.AI_EMOTION,
  UPLIFT_DIMENSIONS.CAMPAIGN_NAME
];
