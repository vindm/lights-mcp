export enum FieldRenderFormat {
  STRING = 'STRING',
  URL = 'URL',
  FACEBOOK_PAGE = 'FACEBOOK_PAGE',
  PERCENTAGE = 'PERCENTAGE',
  USD = 'USD',
  NUMBER = 'NUMBER',
  FLOAT = 'FLOAT'
}

export interface ModelField {
  propertyName: string;
  name: string;
  groupName?: 'Video' | 'Conversion' | 'Traffic' | 'Performance';
  description?: string;
  fieldType: 'DIMENSION' | 'MEASUREMENT';
  aggregationType?: 'SUM';
  sql: string;
  visible: boolean;
  renderFormat: FieldRenderFormat;
}
