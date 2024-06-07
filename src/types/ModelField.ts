export enum FieldRenderFormat {
  STRING = 'STRING',
  URL = 'URL',
  FACEBOOK_PAGE = 'FACEBOOK_PAGE',
  PERCENTAGE = 'PERCENTAGE',
  USD = 'USD',
  MONEY = 'MONEY',
  BOOLEAN = 'BOOLEAN',
  NUMBER = 'NUMBER',
  FLOAT = 'FLOAT'
}

export enum FieldGoalDirection {
  HIGHER = 'HIGHER',
  LOWER = 'LOWER'
}

export interface ModelField {
  propertyName: string;
  name: string;
  groupName?: 'Video' | 'Conversion' | 'Traffic' | 'Performance';
  description?: string;
  fieldType: ModelFieldType;
  aggregationType?: 'SUM';
  goalDirection: FieldGoalDirection;
  sql: string;
  visible: boolean;
  renderFormat: FieldRenderFormat;

  includeThumbnail?: boolean;
}

export enum ModelFieldType {
  MEASUREMENT = 'MEASUREMENT',
  DIMENSION = 'DIMENSION',
  CUSTOM_DIMENSION = 'CUSTOM_DIMENSION',
  CALCULATED = 'CALCULATED'
}
