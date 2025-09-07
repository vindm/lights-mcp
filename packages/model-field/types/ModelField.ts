import { Breakdown } from './Breakdown';

export enum FieldRenderFormat {
  STRING = 'STRING',
  URL = 'URL',
  FACEBOOK_PAGE = 'FACEBOOK_PAGE',
  PERCENTAGE = 'PERCENTAGE',
  USD = 'USD',
  MONEY = 'MONEY',
  BOOLEAN = 'BOOLEAN',
  NUMBER = 'NUMBER',
  FLOAT = 'FLOAT',
  SUPERADS_SCORE = 'SUPERADS_SCORE',
  ACTIVE_STATUS = 'ACTIVE_STATUS'
}

export enum FieldGoalDirection {
  HIGHER = 'HIGHER',
  LOWER = 'LOWER'
}

export enum ModelFieldGroupName {
  Video = 'Video',
  Conversion = 'Conversion',
  Traffic = 'Traffic',
  Performance = 'Performance',
  AI_DIMENSION = 'AI Analyzed',
  CHANNEL_DIMENSION = 'Default',
  CUSTOM_DIMENSION = 'Custom',
  COMPARE_DIMENSION = 'Compare'
}

export enum ModelFieldType {
  MEASUREMENT = 'MEASUREMENT',
  DIMENSION = 'DIMENSION',
  AI_DIMENSION = 'AI_DIMENSION',
  CUSTOM_DIMENSION = 'CUSTOM_DIMENSION',
  CALCULATED = 'CALCULATED',
  DYNAMIC_MEASUREMENT = 'DYNAMIC_MEASUREMENT'
}

export interface ModelField {
  propertyName: string | Breakdown;
  name: string;
  groupName?: ModelFieldGroupName;
  description?: string;
  fieldType: ModelFieldType;
  aggregationType?: 'SUM';
  goalDirection: FieldGoalDirection;
  sql: string;
  visible: boolean;
  renderFormat: FieldRenderFormat;
  includeThumbnail?: boolean;
}

export enum SuperadsMetrics {
  HOOK_SCORE = 'hookScore',
  HOLD_SCORE = 'holdScore',
  CONVERSION_SCORE = 'conversionScore',
  CLICK_SCORE = 'clickScore',
  ENGAGEMENT_SCORE = 'engagementScore'
}
