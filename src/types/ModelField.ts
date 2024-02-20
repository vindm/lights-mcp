export enum FieldRenderFormat {
  STRING = 'STRING',
  URL = 'URL',
  FACEBOOK_PAGE = 'FACEBOOK_PAGE',
  PERCENTAGE = 'PERCENTAGE',
  USD = 'USD',
  BOOLEAN = 'BOOLEAN',
  NUMBER = 'NUMBER',
  FLOAT = 'FLOAT'
}

export interface ModelField {
  propertyName: string;
  name: string;
  groupName?: 'Video' | 'Conversion' | 'Traffic' | 'Performance';
  description?: string;
  fieldType: ModelFieldType;
  aggregationType?: 'SUM';
  sql: string;
  visible: boolean;
  renderFormat: FieldRenderFormat;
}

export enum ModelFieldType {
  MEASUREMENT = 'MEASUREMENT',
  DIMENSION = 'DIMENSION',
  CUSTOM_DIMENSION = 'CUSTOM_DIMENSION',
  CALCULATED = 'CALCULATED'
}
